// File: /(auth)/layout.jsx

export default function AuthLayout({ children }) {
  // This layout will now wrap both sign-in and sign-up pages.
  return (
    <div className="flex justify-center py-24">
      {children}
    </div>
  );
}