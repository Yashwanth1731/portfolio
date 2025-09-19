import React from 'react';
import './NavigationBar.css';
import Index from './Index';

const Education = () => {
  return (
    <div>
      <Index />
      <div className="main" id="Education">
        <h1>Education</h1>
        <div className="edu">
          <table >
            <tr>
              <td>
                <h2>B.Tech</h2>
              </td>
              <td>
                <p>[Computer Science]</p>
              </td>
              <td>
                <p><strong>JYOTHISHMATHI INSTITUTE OF TECHNOLOGY AND SCIENCE</strong></p> 
                <p>Karimnagar-505481</p>
             </td>
              <td>
                <p>2020 – 2024</p>
              </td>
            </tr>

            <tr>
              <td>
                <h2>Intermediate</h2>
              </td>
              <td>
                <p>[Maths, Physics, Chemistry]</p>
              </td>
              <td>
                <p><strong>MANCHERIAL INSTITUTE OF MATHEMATICAL SCIENCE</strong></p>              
                <p>Mancherial-504208</p>
              </td>
              <td>
                <p>2018 - 2020</p>
              </td>
            </tr>
            <tr>
              <td>
                <h2>SSC</h2>
              </td>
              <td>
                <p>[High School]</p>
              </td>
              <td>
                <p><strong>BL. ALPHONSA HIGH SCHOOL</strong></p>
                <p>Ramakrishnapur, Mancherial-504301</p>            
              </td>
              <td>
                <p>2017</p>
              </td>
            </tr>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Education;
