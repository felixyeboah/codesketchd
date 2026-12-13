pub mod memory;

pub struct Order {
    pub cups: u32,
    pub total: u32,
}

pub trait Repository {
    fn save(&mut self, order: Order) -> usize;
    fn find(&self, id: usize) -> Option<&Order>;
}

pub fn place(repo: &mut impl Repository, cups: u32, price: u32) -> usize {
    let order = Order {
        cups,
        total: cups * price,
    };
    repo.save(order)
}
