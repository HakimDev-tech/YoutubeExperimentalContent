import React from "react";
import {Composition, Folder} from "remotion";
import {monthRegistries} from "./lib/registry";
import {compositionDimensions} from "./lib/asset-path";

export const Root: React.FC = () => (
  <>
    {monthRegistries.map((month) => (
      <Folder key={month.month} name={month.month}>
        {Array.from(new Set(month.episodes.map((episode) => episode.week))).map((week) => (
          <Folder key={week} name={week}>
            {month.episodes.filter((episode) => episode.week === week).map((episode) => (
              <Folder key={episode.id} name={episode.id.replace(/_/g, "-")}>
                {episode.formats.map((aspectRatio) => {
                  const dimensions = compositionDimensions(aspectRatio);
                  const formatId = aspectRatio === "16:9" ? "16x9" : "9x16";
                  return (
                    <Composition
                      key={formatId}
                      id={`${episode.id.replace(/_/g, "-")}-${formatId}`}
                      component={episode.component}
                      durationInFrames={episode.durationInFrames}
                      fps={episode.fps}
                      width={dimensions.width}
                      height={dimensions.height}
                      defaultProps={{...episode.defaultProps, aspectRatio}}
                      calculateMetadata={episode.calculateMetadata}
                      schema={episode.schema}
                    />
                  );
                })}
              </Folder>
            ))}
          </Folder>
        ))}
      </Folder>
    ))}
  </>
);
