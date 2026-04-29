<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Neuron;

class NeuronController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $Neurons = Neuron::orderBy('id','asc')->paginate(5);
        return view('Neuron.index',compact('Neurons'))
                ->with('i',(request()->input('page',1) -1)*5);
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        return view('Neuron.create');
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {

        $request->validate([
            'namaNeuron'=>'required',
            'nimNeuron' => 'required',
            'angkatanNeuron'=>'required',
            'judulskripsiNeuron' => 'required',
            'pembimbing1'=>'required',
            'pembimbing2' => 'required',
            //'gambarNeuron' => 'required|image|mimes:jpg,png,jpeg'
        ]);
 
        Neuron::create($request->all());
        return redirect()->route('Neuron.index')
                         ->with('success','Data berhasil ditambahkan');
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        $Neuron = Neuron::find($id);
        return view('Neuron.detail', compact('Neuron'));
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function edit($id)
    {
        $Neuron = Neuron::find($id);
        return view('Neuron.edit', compact('Neuron'));
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        $request->validate([
            'namaNeuron'=>'required',
            'nimNeuron' => 'required',
            'angkatanNeuron'=>'required',
            'judulskripsiNeuron' => 'required',
            'pembimbing1'=>'required',
            'pembimbing2' => 'required',
            //'gambarNeuron' => 'required|image|mimes:jpg,png,jpeg'
        ]);
        $Neuron = Neuron::find($id);
        $Neuron->namaNeuron = $request->get('namaNeuron');
        $Neuron->nimNeuron = $request->get('nimNeuron');
        $Neuron->angkatanNeuron = $request->get('angkatanNeuron');
        $Neuron->judulskripsiNeuron = $request->get('judulskripsiNeuron');
        $Neuron->pembimbing1 = $request->get('pembimbing1');
        $Neuron->pembimbing2 = $request->get('pembimbing2');
        $Neuron->save();
        return redirect()->route('Neuron.index')
                         ->with('success', 'Data berhasil diupdate');
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $Neuron = Neuron::find($id);
        $Neuron->delete();
        return redirect()->route('Neuron.index')
                         ->with('success', 'Data Project berhasil dihapus');
    }
}
