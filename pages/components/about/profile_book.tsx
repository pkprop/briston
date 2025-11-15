import Image from "next/image";
export default function ProfileBook() {
  return (
    <>
      <section className="profile mb-10">
         <div className="container">
            <input type="radio" name="page" id="page-1" checked />
          <input type="radio" name="page" id="page-2" />
          <input type="radio" name="page" id="page-3" />
          <input type="radio" name="page" id="page-4" />
          <div className="book">
            <label htmlFor="page-1"className="book__page book__page--left book__page--1">
              <div className="page__content">
                <h2>Cover</h2>
                <p>Click right page to open.</p>
                <div className="page__number">1</div>
              </div>
            </label>
            <label htmlFor="page-2"className="book__page book__page--right book__page--2">
              <div className="page__content">
                <h2>Page 2</h2>
                <p>Inside front cover content.</p>
                <div className="page__number">2</div>
              </div>
            </label>

            <label htmlFor="page-3"className="book__page book__page--left book__page--3">
              <div className="page__content">
                <h2>Page 3</h2>
                <p>Left side page of sheet 2.</p>
                <div className="page__number">3</div>
              </div>
            </label>
            <label htmlFor="page-4"className="book__page book__page--right book__page--4">
              <div className="page__content">
                <h2>Page 4</h2>
                <p>Right side page of sheet 2.</p>
                <div className="page__number">4</div>
              </div>
            </label>
          </div>
          
         </div>
      </section>
    </>
  );
}