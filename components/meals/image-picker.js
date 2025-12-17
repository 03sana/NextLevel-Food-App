"use client";
import { useRef } from "react";
import classes from "./image-picker.module.css";
import Image from "next/image";
import { useState } from "react";

export default function ImagePicker({ label, name }) {
  const [pickedImage, setPickedImage] = useState();

  const ImgInput = useRef();

  function handlePickClick() {
    ImgInput.current.click();
  }

  function handleImageChange(event) {
    const file = event.target.files[0];
    if (!file) {
      setPickedImage(null);
      return;
    }

    const fileReader = new FileReader();
    fileReader.readAsDataURL(file);

    fileReader.onload = () => {
      setPickedImage(fileReader.result);
    };
  }

  return (
    <div className={classes.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={classes.controls}>
        <div className={classes.preview}>
          {!pickedImage && <p>No image picked yet.</p>}
          {pickedImage && <Image src={pickedImage} alt="Selected image" fill />}
        </div>
        <input
          className={classes.input}
          type="file"
          id={name}
          accept="image/png, image/jpeg"
          name={name}
          ref={ImgInput}
          onChange={handleImageChange}
          required
        />

        <button
          type="button"
          onClick={handlePickClick}
          className={classes.button}
        >
          Pick an Image
        </button>
      </div>
    </div>
  );
}
