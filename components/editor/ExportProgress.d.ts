import React from 'react';

export interface ExportProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 0..100. */
  value?: number;
  /** Uppercase mono status, e.g. "Exporting". */
  status?: string;
  /** Output spec line, e.g. "1080p · 30fps · 24.6 MB". */
  spec?: string;
  /** e.g. "about 40s left". */
  eta?: string;
  /** Swaps the number for a success check. */
  done?: boolean;
}

export function ExportProgress(props: ExportProgressProps): JSX.Element;
