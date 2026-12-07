import { useState } from "react";
import { ArrowUpRight, Check, LockKeyhole, MessageCircle, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { canAccessCommunity, royal } from "@/lib/royal";

export function RegistrationDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [openedRegistration, setOpenedRegistration] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  return <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="registration-dialog">
      <DialogHeader>
        <span className="dialog-icon"><UserPlus /></span>
        <DialogTitle className="text-2xl">Seu próximo passo começa aqui.</DialogTitle>
        <DialogDescription>Crie sua conta na Royal Binary e, depois, entre na nossa comunidade.</DialogDescription>
      </DialogHeader>
      <div className="registration-step"><span className="step-number">01</span><div><h3>Faça seu cadastro</h3><p>Você será direcionado à plataforma Royal Binary.</p></div></div>
      <Button variant="royal" size="royal" asChild><a href={royal.registrationUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpenedRegistration(true)}>Criar minha conta <ArrowUpRight /></a></Button>
      <div className="registration-step"><span className="step-number">02</span><div><h3>Volte para liberar o grupo</h3><p>Após concluir o cadastro, confirme abaixo.</p></div></div>
      <label className={`confirmation-label ${!openedRegistration ? "confirmation-disabled" : ""}`}><input type="checkbox" checked={confirmed} disabled={!openedRegistration} onChange={e => setConfirmed(e.target.checked)} /><span>Confirmo que concluí meu cadastro na Royal Binary.</span></label>
      {unlocked ? <div className="unlocked-community"><div><Check className="size-4" /> Acesso à comunidade liberado</div><Button variant="royal" size="royal" asChild><a href={royal.communityUrl} target="_blank" rel="noopener noreferrer">Entrar no grupo <MessageCircle /></a></Button></div> : <Button variant="subtle" size="royal" disabled={!canAccessCommunity(openedRegistration, confirmed)} onClick={() => setUnlocked(true)}><LockKeyhole /> Liberar acesso ao grupo</Button>}
      <p className="confirmation-note">A liberação usa sua declaração de cadastro, sem verificação automática pela Royal Binary.</p>
    </DialogContent>
  </Dialog>;
}