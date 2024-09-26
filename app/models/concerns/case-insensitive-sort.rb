module CaseInsensitiveSortConcern
  extend ActiveSupport::Concern

  included do
    columns.each do |column|
      if column.type == :string
        ransacker column.name.to_sym, type: :string do
          Arel.sql("lower(#{table_name}.#{column.name})")
        end
      end
    end
  end

end
