use std::sync::Mutex;
use std::thread;

use cafe::memory::Memory;
use cafe::{Repository, place};

fn main() {
    let repo = Mutex::new(Memory::default());
    let batches: [&[u32]; 4] = [&[2, 1, 3], &[1, 2, 1], &[4, 1], &[2, 2, 1]];

    thread::scope(|scope| {
        for cups_list in batches {
            scope.spawn(|| {
                for &cups in cups_list {
                    let mut guard = repo.lock().expect("repository lock poisoned");
                    place(&mut *guard, cups, 250);
                }
            });
        }
    });

    let repo = repo.into_inner().expect("repository lock poisoned");
    let expected: usize = batches.iter().map(|b| b.len()).sum();
    let mut grand_total = 0u32;
    for id in 1..=expected {
        if let Some(order) = repo.find(id) {
            grand_total += order.total;
        }
    }
    println!("Processed {expected} orders across {} threads ({grand_total} cents total)", batches.len());
}
