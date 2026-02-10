export type VideoSuggestion = {
  id: string;
  title: string;
  type: 'video';
};

export type ChannelSuggestion = {
  id: string;
  name: string;
  type: 'channel';
};

export type SearchSuggestion = VideoSuggestion | ChannelSuggestion;
