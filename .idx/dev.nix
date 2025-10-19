# To learn more about how to use Nix to configure your environment
# see: https://firebase.google.com/docs/studio/customize-workspace
{pkgs}: {
  # Which nixpkgs channel to use.
  channel = "stable-24.11"; # or "unstable"
  # Use https://search.nixos.org/packages to find packages
  packages = [
    pkgs.nodejs_20
    pkgs.zulu
    # CORRECTED: Use pkgs.flutter instead of just flutter
    pkgs.flutter
    # CORRECTED: Use pkgs.jdk17 instead of just jdk17
    pkgs.jdk17
  ];
  # Sets environment variables in the workspace
  env = {
    # It is a good idea to set JAVA_HOME explicitly for the Android build
    JAVA_HOME = "${pkgs.jdk17}";
  };
  # ... rest of the config is fine ...
}