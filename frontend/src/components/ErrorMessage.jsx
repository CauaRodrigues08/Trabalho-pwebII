export default function ErrorMessage({ message }) {
  return message ? <p className="text-red-500 mt-2">{message}</p> : null;
}
