import { Link } from 'react-router-dom'
import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'

export default function NotFoundPage() {
  return (
    <Container className="section-y text-center">
      <h1 className="text-h2">Page not found</h1>
      <p className="mt-3">The page you’re looking for doesn’t exist or was moved.</p>
      <Button as={Link} to="/" className="mt-8">Back to home</Button>
    </Container>
  )
}
