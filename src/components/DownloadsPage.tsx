import { motion } from 'framer-motion';
import { Download, Monitor, CheckCircle, Apple, Laptop } from 'lucide-react';
import { useEffect, useState } from 'react';

const navigate = (path: string) => {
  window.location.href = path;
};

type DownloadPlatformId = 'windows' | 'macos' | 'linux';

interface DownloadOption {
  id: DownloadPlatformId;
  platform: string;
  icon: React.ReactNode;
  assetExtension?: string;
  version?: string;
  size?: string;
  description: string;
  downloadUrl: string;
  isRecommended?: boolean;
  requirements?: string[];
}

interface GithubAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

interface GithubRelease {
  tag_name: string;
  assets: GithubAsset[];
  html_url: string;
}

const RELEASES_URL =
  'https://github.com/Hkattelu/Synapse-Releases/releases/latest';

const SIDECAR_SUFFIXES = [
  '.sha256',
  '.sha256sum',
  '.sig',
  '.asc',
  '.zsync',
  '.blockmap',
] as const;

// Sidecar assets (checksums, signatures, patch metadata, etc.) are not
// presented as the primary download.
const isSidecarAsset = (name: string) => {
  const lowerName = name.toLowerCase();
  return SIDECAR_SUFFIXES.some((suffix) => lowerName.endsWith(suffix));
};

// Heuristic: choose the largest non-sidecar asset that matches the extension.
const findBestAssetByExtension = (
  assets: GithubAsset[],
  assetExtension: string
) => {
  const normalizedExtension = assetExtension.toLowerCase();
  let best: GithubAsset | undefined;

  for (const asset of assets) {
    const name = asset.name.toLowerCase();
    if (!name.endsWith(normalizedExtension)) continue;
    if (isSidecarAsset(name)) continue;

    if (!best || asset.size > best.size) {
      best = asset;
    }
  }

  return best;
};

const DownloadCard: React.FC<{ option: DownloadOption }> = ({ option }) => {
  const handleDownload = () => {
    if (option.downloadUrl === '/projects') {
      navigate('/projects');
      return;
    }

    if (typeof window === 'undefined') return;

    const link = document.createElement('a');
    link.href = option.downloadUrl;
    link.download = '';
    link.setAttribute('target', '_blank');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="relative bg-white dark:bg-[#181e2b] border rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-slate-200 dark:border-[#232f48] hover:border-primary/50"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
            {option.icon}
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {option.platform}
            </h3>
            {option.version && (
              <p className="text-sm text-slate-500 dark:text-[#92a4c9]">
                Version {option.version}
              </p>
            )}
          </div>
        </div>
        {option.size && (
          <span className="text-xs text-black dark:text-white bg-slate-100 dark:bg-[#232f48] px-2 py-1 rounded">
            {option.size}
          </span>
        )}
      </div>

      <p className="text-slate-600 dark:text-slate-300 mb-4">
        {option.description}
      </p>

      {option.requirements && (
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
            Requirements:
          </h4>
          <ul className="space-y-1">
            {option.requirements.map((req, index) => (
              <li
                key={index}
                className="flex items-start text-sm text-slate-600 dark:text-slate-400"
              >
                <CheckCircle className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        onClick={handleDownload}
        className="w-full font-bold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 bg-slate-100 dark:bg-[#232f48] hover:bg-slate-200 dark:hover:bg-[#2a3a5a] text-slate-900 dark:text-white"
      >
        <Download className="w-5 h-5" />
        <span>Download for {option.platform}</span>
      </button>
    </motion.div>
  );
};

const DownloadsPage: React.FC = () => {
  const [latestVersion, setLatestVersion] = useState<string | undefined>();
  const [hasTriedToLoadRelease, setHasTriedToLoadRelease] = useState(false);

  const renderReleaseInfo = () => {
    if (latestVersion) {
      return (
        <>
          Latest release: {latestVersion}. Download Synapse from the{' '}
          <a
            href={RELEASES_URL}
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            releases page
          </a>
          .
        </>
      );
    }

    if (!hasTriedToLoadRelease) {
      return 'Loading latest release information...';
    }

    return (
      <>
        Unable to load release information right now. You can still download
        Synapse from the{' '}
        <a
          href={RELEASES_URL}
          className="text-primary hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          releases page
        </a>
        .
      </>
    );
  };

  const [downloadOptions, setDownloadOptions] = useState<DownloadOption[]>([
    {
      id: 'windows',
      platform: 'Windows',
      icon: <Monitor className="w-6 h-6 text-primary" />,
      assetExtension: '.exe',
      description:
        'Native Windows application with full desktop integration and performance optimization.',
      downloadUrl: RELEASES_URL,
      isRecommended: true,
      requirements: [
        'Windows 10 or later (64-bit)',
        '4GB RAM minimum, 8GB recommended',
        '2GB free disk space',
        'DirectX 11 compatible graphics',
      ],
    },
    {
      id: 'macos',
      platform: 'macOS',
      icon: <Apple className="w-6 h-6 text-primary" />,
      assetExtension: '.dmg',
      description:
        'Optimized for macOS with native Apple Silicon support and seamless integration.',
      downloadUrl: RELEASES_URL,
      requirements: [
        'macOS 11.0 (Big Sur) or later',
        'Intel or Apple Silicon processor',
        '4GB RAM minimum, 8GB recommended',
        '2GB free disk space',
      ],
    },
    {
      id: 'linux',
      platform: 'Linux',
      icon: <Laptop className="w-6 h-6 text-primary" />,
      assetExtension: '.AppImage',
      description:
        'AppImage format for universal Linux compatibility across all major distributions.',
      downloadUrl: RELEASES_URL,
      requirements: [
        'Ubuntu 18.04+ / Fedora 32+ / Arch Linux',
        'X11 or Wayland display server',
        '4GB RAM minimum, 8GB recommended',
        '2GB free disk space',
      ],
    },
  ]);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    const url =
      'https://api.github.com/repos/Hkattelu/Synapse-Releases/releases/latest';

    const fetchLatestRelease = async () => {
      try {
        const response = await fetch(url, {
          signal: controller.signal,
          headers: {
            Accept: 'application/vnd.github.v3+json',
          },
        });
        if (!response.ok) return;

        const data: GithubRelease = await response.json();
        if (!isMounted) return;

        setLatestVersion(data.tag_name);

        setDownloadOptions((prevOptions) =>
          prevOptions.map((option) => {
            const baseOption: DownloadOption = {
              ...option,
              version: data.tag_name,
            };

            const extension = option.assetExtension;
            const asset = extension
              ? findBestAssetByExtension(data.assets, extension)
              : undefined;

            if (asset) {
              const sizeInMB = Math.round(asset.size / (1024 * 1024));
              return {
                ...baseOption,
                size: `${sizeInMB} MB`,
                downloadUrl: asset.browser_download_url,
              };
            }

            return {
              ...baseOption,
              downloadUrl: extension
                ? data.html_url || option.downloadUrl
                : option.downloadUrl,
            };
          })
        );
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          if (import.meta.env.DEV) {
            console.warn('Failed to fetch release info:', error);
          }
        }
      } finally {
        clearTimeout(timeoutId);
        if (isMounted) {
          setHasTriedToLoadRelease(true);
        }
      }
    };

    fetchLatestRelease();

    return () => {
      isMounted = false;
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#101622]">
      {/* Navigation */}
      <nav className="bg-white dark:bg-[#111722] border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => navigate('/')}
              className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
            >
              <div
                className="bg-center bg-no-repeat bg-cover rounded-full h-8 w-8 shrink-0"
                style={{
                  backgroundImage: `url('/branding/logo.svg')`,
                }}
              />
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                Synapse Studio
              </h1>
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Download Synapse Studio
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              Choose the perfect version for your platform. All versions include
              the same powerful features for creating programmatic video
              content.
            </p>
          </motion.div>

          {/* Download Options */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {downloadOptions.map((option) => (
              <DownloadCard key={option.id} option={option} />
            ))}
          </div>

          {/* Release Notes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-8 bg-primary/10 border border-primary/30 rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
              Core Features
            </h3>

            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
              {renderReleaseInfo()} These core capabilities are available in all
              current builds of Synapse.
            </p>

            <ul className="space-y-2 text-slate-700 dark:text-slate-300">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>
                  Initial release with full video editing capabilities
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Multi-track timeline with drag-and-drop support</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Real-time preview powered by Remotion</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Export to multiple formats (MP4, WebM, MOV)</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Cross-platform compatibility</span>
              </li>
            </ul>
          </motion.div>

          {/* Donation / Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <div className="bg-gradient-to-br from-slate-100 to-slate-50 dark:from-[#181e2b] dark:to-[#111722] border border-slate-200 dark:border-[#232f48] rounded-xl p-8 max-w-2xl mx-auto shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Support the Project
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Synapse Studio is open source and free to use. If you find it
                valuable for your content creation workflow, consider supporting
                development.
              </p>
              <a
                href="https://ko-fi.com/glowstringman"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF5E5B] hover:bg-[#FF4542] text-white rounded-full font-bold transition-all shadow-lg shadow-[#FF5E5B]/20 hover:shadow-[#FF5E5B]/40 hover:-translate-y-0.5"
              >
                <span>☕</span> Buy me a coffee
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DownloadsPage;
