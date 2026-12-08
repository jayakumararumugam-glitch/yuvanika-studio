"use client";

import React from "react";

interface WebGLGuardProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
}

interface WebGLGuardState {
  hasError: boolean;
}

export class WebGLGuard extends React.Component<
  WebGLGuardProps,
  WebGLGuardState
> {
  constructor(props: WebGLGuardProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): WebGLGuardState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
