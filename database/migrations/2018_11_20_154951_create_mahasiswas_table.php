<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class CreateNeuronsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('Neurons', function (Blueprint $table) {
            $table->increments('id');
            $table->string('namaNeuron');
            $table->integer('nimNeuron');
            $table->string('angkatanNeuron');
            $table->text('judulskripsiNeuron');
            $table->string('pembimbing1');
            $table->string('pembimbing2');
            //$table->string('gambarNeuron');
           //$table->string('path');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('Neurons');
    }
}
