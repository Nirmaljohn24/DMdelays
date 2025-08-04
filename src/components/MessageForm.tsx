import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState } from "react";

const MessageForm = () => {
  const [message, setMessage] = useState<string>('');
  const [delay, setDelay] = useState<number>(5);
  const [isSending, setIsSending] = useState<boolean>(false);
  const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null);
  const [sentMessages, setSentMessages] = useState<string>('');

  const handleSend = () => {
    setIsSending(true);

    const id = setTimeout(() => {
      setSentMessages(message);
      setMessage('');
      setIsSending(false);
    }, delay * 1000);

    setTimerId(id);
  };

  const handleCancel = () => {
    if (timerId) clearTimeout(timerId);
    setIsSending(false);
    setMessage('');
    setSentMessages('');
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded-lg shadow-sm bg-white space-y-4">
      <h1 className="text-2xl font-bold text-gray-800">DM Delay Button</h1>

      <Textarea
        placeholder="Enter your message here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <Input
        type="number"
        placeholder="Delay in Seconds..."
        value={delay}
        onChange={(e) => setDelay(Number(e.target.value))}
        disabled={isSending}
      />

      {!isSending ? (
        <Button className="w-full" onClick={handleSend}>
          Send with Delay...
        </Button>
      ) : (
        <Button className="w-full" onClick={handleCancel} variant="destructive">
          Cancel Sending...
        </Button>
      )}

      {sentMessages && (
        <div className="mt-4 p-4 bg-green-100 text-green-800 rounded">
          <p className="font-semibold">Message Sent:</p>
          <p>{sentMessages}</p>
        </div>
      )}
    </div>
  );
};

export default MessageForm;
