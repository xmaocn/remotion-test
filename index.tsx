import { registerRoot, AbsoluteFill, Text } from "remotion";

const HelloWorld = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#1a1a2e", alignItems: "center", justifyContent: "center" }}>
      <Text style={{ fontSize: 120, color: "white", fontWeight: "bold" }}>
        Hello World!
      </Text>
      <Text style={{ fontSize: 60, color: "#4ade80", marginTop: 40 }}>
        Welcome to Remotion
      </Text>
    </AbsoluteFill>
  );
};

registerRoot(HelloWorld);
