export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <p>© {year} Monindra Roy. Built with React.</p>
    </footer>
  )
}



