import { Mail, Phone, MapPin, Edit, Trash2, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
 
export const DealerCard = ({ dealer, onEdit, onDelete }) => {
  return (
    <Card className="overflow-hidden group hover:border-primary transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex flex-col items-center text-center space-y-4">
          <Avatar className="h-20 w-20 border-2 border-muted">
            <AvatarImage src={dealer.profileImage} alt={dealer.fullName} />
            <AvatarFallback className="text-xl bg-primary/10 text-primary">
              {dealer.fullName.charAt(0)}
            </AvatarFallback>
          </Avatar>
         
          <div>
            <h3 className="font-bold text-lg leading-tight">{dealer.fullName}</h3>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-green-100 text-green-700">
              Active Dealer
            </span>
          </div>
 
          <div className="w-full space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> {dealer.email}</div>
            <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> {dealer.phone}</div>
            <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {dealer.city?.name || 'Assigned City'}</div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-3 bg-muted/50 border-t flex justify-between gap-2">
        <Button variant="ghost" size="sm" onClick={() => onEdit(dealer)} className="flex-1 hover:bg-primary/10 hover:text-primary">
          <Edit className="h-4 w-4 mr-2" /> Edit
        </Button>
        <Button variant="ghost" size="sm" onClick={() => onDelete(dealer._id)} className="flex-1 hover:bg-destructive/10 hover:text-destructive">
          <Trash2 className="h-4 w-4 mr-2" /> Delete
        </Button>
      </CardFooter>
    </Card>
  );
};