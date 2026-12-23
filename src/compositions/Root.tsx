import React from "react";
import { Composition } from "remotion";
import { ChannelIntro } from "../scenes/intro/ChannelIntro";
import { ShortWorkflow } from "../scenes/automation/ShortWorkflow";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="ChannelIntro" component={ChannelIntro} durationInFrames={720} fps={60} width={1920} height={1080} />
    <Composition id="ShortWorkflow" component={ShortWorkflow} durationInFrames={3600} fps={60} width={1080} height={1920} />
  </>
);
