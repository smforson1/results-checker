export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-secondary text-secondary-foreground mt-auto">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 text-center sm:text-left">
            <div className='md:col-span-1'>
                <h3 className="font-bold text-lg">ResultSwift</h3>
                <p className="text-sm text-muted-foreground">Secure Online Results Portal</p>
            </div>
          <div className='space-y-2'>
            <h3 className="font-bold">Contact</h3>
            <p className="text-sm text-muted-foreground">123 Education Lane, Knowledge City, 12345</p>
            <p className="text-sm text-muted-foreground">Email: support@resultswift.edu</p>
          </div>
          <div className='space-y-2'>
            <h3 className="font-bold">Legal</h3>
            <p className="text-sm text-muted-foreground">Privacy Policy</p>
            <p className="text-sm text-muted-foreground">Terms of Service</p>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} ResultSwift. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
