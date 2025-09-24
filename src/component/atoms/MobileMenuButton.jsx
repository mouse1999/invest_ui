import React from 'react'
import Button from './Button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons';

function MobileMenuButton() {
  return (
    <Button
      variant="mobile"
      label={<FontAwesomeIcon icon={faBars} />}
    />
  )
}

export default MobileMenuButton