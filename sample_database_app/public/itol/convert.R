#!/usr/bin/env Rscript

suppressPackageStartupMessages({
  library(ape)
  library(ggtree)
})

args <- commandArgs(trailingOnly = TRUE)

if (length(args) < 2) {
  stop("Usage: Rscript convert.R <input_newick> <output_tsv>", call. = FALSE)
}

input_newick <- args[[1]]
output_tsv <- args[[2]]

tree <- read.tree(input_newick)
tree_table <- fortify(tree)

write.table(
  tree_table,
  file = output_tsv,
  sep = "\t",
  row.names = FALSE,
  quote = FALSE
)
