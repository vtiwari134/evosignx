const Footer = () => {
  return (
    <footer className="border-t bg-white px-10 py-6 mt-10">
      <div className="flex justify-between">
        <div>
          <h2 className="font-bold text-2xl">
            Executive Flow
          </h2>

          {/* <p className="text-sm mt-2">
            © 2024 Executive Flow. Secure Enterprise Document Management.
          </p> */}
        </div>

        <div className="flex gap-8 text-gray-500">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Trust Center</span>
          <span>Compliance</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;