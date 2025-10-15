import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import './CustomCard.css';

const CustomCard = (props) => (
    <Card id='tarjeta' sx={{ maxWidth: 345 }}>
        <CardActionArea>
            <div id='imagen-fondo'>
                <CardMedia
                    component="img"
                    image={'https://cdn.thesimpsonsapi.com/500' + props.img} />
            </div>
            <CardContent>
                <div id='informacion-personaje'>
                    <Typography>
                        <p id='nombre-personaje' className='sobreponer'>
                            {props.name}</p>
                    </Typography>
                    <Typography>
                        <p className='subtitulo-color dimension '>Genero:</p>
                        <p className='informacion-color dimension'>{props.gender}</p>
                    </Typography>
                    <Typography>
                        <p className='subtitulo-color dimension '>Ocupación:</p>
                        <p className='informacion-color dimension'>{props.occupation}</p>
                    </Typography>
                    <Typography>
                        <p className='subtitulo-color dimension'>Estado:</p>
                        <p className='informacion-color dimension'>{props.status}</p>
                    </Typography>
                    <Typography>
                        <p className='subtitulo-color dimension'>Frase:</p>
                        <p className='informacion-color dimension'>{props.phrases}</p>
                    </Typography>
                </div>
            </CardContent>
        </CardActionArea>
    </Card>
)

export default CustomCard
