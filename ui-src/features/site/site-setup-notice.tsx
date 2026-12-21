import { ExternalLinkIcon } from "@tetherto/mdk-react-devkit";

import { Notice, type NoticeSize } from "../../components/notice";
import type { SiteSetupProblem } from "../../api/contract";

/** The README section that walks through writing the two files. */
const README_URL = "https://github.com/tetherto/mdk-app-reporting-tool#run-it-on-a-real-site";

/** `a and b`, `a` or nothing, for however many of the two paths the app resolved. */
const fileList = (problem: SiteSetupProblem): string | null => {
  const files = [problem.siteConfig, problem.catalogue].filter((p) => p !== null);
  return files.length === 0 ? null : files.join(" and ");
};

/**
 * What the app shows until someone gives it a site config: the files to write,
 * and why the ones it looked for didn't do. Installing the app doesn't create
 * them, so this is the first thing most operators see.
 */
export const SiteSetupNotice = ({
  problem,
  size = "block",
}: {
  problem: SiteSetupProblem;
  size?: NoticeSize;
}) => {
  const files = fileList(problem);
  const what =
    problem.code === "ERR_CONFIG_MISSING"
      ? "This app has no site config yet"
      : "This app's site config cannot be read";
  return (
    <Notice
      size={size}
      message={
        size === "inline" ? (
          `${what}.`
        ) : (
          <>
            <strong>{what}.</strong>
            {files === null ? null : (
              <>
                {" "}
                Write {files} — the site's name and timezone, its mining units, meters, pool and
                market devices, and the miner models they run.
              </>
            )}
            <br />
            <span className="reporting-setup__detail">{problem.message}</span>
          </>
        )
      }
      action={
        <a className="reporting-notice__link" href={README_URL} target="_blank" rel="noreferrer">
          How to write a site config
          <ExternalLinkIcon size={12} />
        </a>
      }
    />
  );
};
