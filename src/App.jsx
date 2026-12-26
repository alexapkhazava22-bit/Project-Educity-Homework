import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="container">
        <header>
          <div className='header-left'>
            <img src="/logo.png" alt="logo" />
          </div>

          <div className='header-right'>
            <img src="/facebooklogo.png" alt="facebook logo" />
            <img src="/instagramlogo.png" alt="instagram logo" />
          </div>
        </header>

        <section className='down-header-part'>
          <h2>Write a captivating header here to engage your customers</h2>
          <button>Call to action</button>
        </section>

        <section className='card1'>
          <img src="/card1.svg" alt="images men taking photos" />
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue. Vestibulum auctor ornare leo, non suscipit magna interdum eu. Curabitur pellentesque nibh nibh, at maximus ante fermentum sit amet. Pellentesque commodo lacus at sodales sodales. Quisque sagittis orci ut diam condimentum, vel euismod erat placerat. In iaculis arcu eros, eget temp</p>
          <button>Call to action</button>
        </section>

        <section className='card2'>
          <div className="left-card2">
            <h2>Write a captivating header here to engage your customers</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue. Vestibulum auctor ornare leo, non suscipit magna interdum eu. Curabitur pellentesque nibh nibh, at maximus ante fermentum sit amet. Pellentesque commodo lacus at sodales sodales. Quisque sagittis orci ut diam condimentum, vel euismod erat placerat. In iaculis arcu eros, eget temp</p>
          </div>
          <div className="right-card2">
            <img src="/card2.svg" alt="man taking photo" />
          </div>
        </section>

        <section className='card3'>
          <h2>Engage your customers</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue. Vestibulum auctor ornare leo, non suscipit magna interdum eu. Curabitur pellentesque nibh nibh, at maximus ante fermentum sit amet. Pellentesque commodo lacus at sodales sodales. Quisque sagittis orci ut diam condimentum, vel euismod erat placerat. In iaculis arcu eros, eget temp</p>
          <button>Call to action</button>
          <img src="/card3.svg" alt="people" />
        </section>

        <section className='email-request'>
          <h2>Subscribe to our mailing list</h2>
          <div className="left-right-request">
            <div className="request-text">
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue. Vestibulum auctor ornare leo, non suscipit magna interdum eu. Curabitur pellentesque nibh nibh, at maximus ante fermentum sit amet. Pellentesque commodo lacus at sodales sodales. Quisque sagittis orci ut diam condimentum, vel euismod erat placerat. In iaculis arcu eros, eget temp</p>
            </div>
            <div className="request">
              <input type="text" placeholder='Name' />
              <input type="text" placeholder='Email' />
              <button>Call to action</button>
            </div>
          </div>
        </section>
      </div>

      <section className='footer-banner'>
        <h2>Engage your customers</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue. Vestibulum auctor ornare leo, non suscipit magna interdum eu. Curabitur pellentesque nibh nibh, at maximus ante fermentum sit amet. Pellentesque commodo lacus at sodales sodales. Quisque sagittis orci ut diam condimentum, vel euismod erat placerat. In iaculis arcu eros, eget temp</p>
        <button>Call to action</button>
      </section>

      <footer>
        <div className='header-left'>
          <img src="/logo.png" alt="logo" />
        </div>

        <div className='header-right'>
          <img src="/facebooklogo.png" alt="facebook logo" />
          <img src="/instagramlogo.png" alt="instagram logo" />
        </div>
      </footer>
    </>
  )
}

export default App
