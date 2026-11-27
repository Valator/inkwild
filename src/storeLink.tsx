import './styles/global.css' // first, so component styles can override it
import { mountPage } from './mount'
import { StoreLinkPage } from './pages/StoreLinkPage/StoreLinkPage'

mountPage(<StoreLinkPage />)
