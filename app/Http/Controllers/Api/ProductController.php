<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->query('search');
        return response()->json(Product::when($search, fn ($q) => $q->where('name', 'like', "%{$search}%"))->latest()->get());
    }

    public function show(Product $product)
    {
        return response()->json($product);
    }

    public function store(Request $request)
    {
        return response()->json(Product::create($this->rules($request)), 201);
    }

    public function update(Request $request, Product $product)
    {
        $product->update($this->rules($request));
        return response()->json($product);
    }

    public function destroy(Product $product)
    {
        $product->delete();
        return response()->json(['message' => 'Deleted.']);
    }

    private function rules(Request $request): array
    {
        $need = $request->isMethod('patch') ? 'sometimes|required' : 'required';
        return $request->validate([
            'name' => "$need|string|max:255",
            'price' => "$need|numeric|min:1|max:999999",
            'category' => "$need|string|max:50",
            'stock' => "$need|integer|min:0",
            'description' => 'nullable|string|max:1000',
        ]);
    }
}
