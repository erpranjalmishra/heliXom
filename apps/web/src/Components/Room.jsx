import { useEffect, useRef } from "react";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
import { useParams } from "react-router-dom";

const Room = () => {
  const { id } = useParams();
  const meetingContainerRef = useRef(null);

  const appID = Number(import.meta.env.VITE_ZEGO_APP_ID);
  const serverSecret = import.meta.env.VITE_ZEGO_SERVER_SECRET;
  const isConfigured = Number.isFinite(appID) && appID > 0 && Boolean(serverSecret);

  useEffect(() => {
    if (!isConfigured || !meetingContainerRef.current) {
      return;
    }

    const myMeeting = async () => {
      // WARNING: generateKitTokenForTest is for local prototyping only.
      // In production, generate Kit Tokens on a secure backend server so
      // serverSecret is never shipped to the browser.
      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        appID,
        serverSecret,
        id,
        Date.now().toString(),
        "heliXom User"
      );

      const zp = ZegoUIKitPrebuilt.create(kitToken);

      zp.joinRoom({
        container: meetingContainerRef.current,
        sharedLinks: [
          {
            name: "Personal link",
            url: `${window.location.origin}/room/${id}`,
          },
        ],
        scenario: {
          mode: ZegoUIKitPrebuilt.OneONoneCall,
        },
      });
    };

    myMeeting();
  }, [id, appID, serverSecret, isConfigured]);

  if (!isConfigured) {
    return (
      <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
        <h2>Video call not configured</h2>
        <p>
          Copy <code>apps/web/.env.example</code> to <code>apps/web/.env</code>{" "}
          and set <code>VITE_ZEGO_APP_ID</code> and{" "}
          <code>VITE_ZEGO_SERVER_SECRET</code> to start a call.
        </p>
      </div>
    );
  }

  return (
    <div
      className="myCallContainer"
      ref={meetingContainerRef}
      style={{ width: "100vw", height: "100vh" }}
    ></div>
  );
};

export default Room;
