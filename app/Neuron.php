<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Neuron extends Model
{
    protected $fillable = ['namaNeuron','nimNeuron','angkatanNeuron','judulskripsiNeuron','pembimbing1','pembimbing2'];
}
