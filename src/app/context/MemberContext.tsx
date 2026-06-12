import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { Member, getMembers, saveMembers, getMemberSession, setMemberSession, clearMemberSession } from "../lib/memberStore";

interface MemberContextType {
  member: Member | null;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  refresh: () => void;
}

const MemberContext = createContext<MemberContextType>({
  member: null,
  login: () => ({ ok: false }),
  logout: () => {},
  refresh: () => {},
});

export function MemberProvider({ children }: { children: ReactNode }) {
  const [member, setMember] = useState<Member | null>(() => {
    const id = getMemberSession();
    if (!id) return null;
    return getMembers().find((m) => m.id === id) ?? null;
  });

  const login = useCallback((email: string, password: string) => {
    const members = getMembers();
    const found = members.find(
      (m) => m.email.toLowerCase() === email.toLowerCase() && m.password === password
    );
    if (!found) return { ok: false, error: "Invalid email or password." };
    if (found.status === "pending") return { ok: false, error: "Your account is pending admin approval." };
    if (found.status === "rejected") return { ok: false, error: "Your registration was not approved. Contact us for details." };
    if (found.status === "inactive") return { ok: false, error: "Your account is inactive. Please contact the office." };
    setMemberSession(found.id);
    setMember(found);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    clearMemberSession();
    setMember(null);
  }, []);

  const refresh = useCallback(() => {
    const id = getMemberSession();
    if (!id) { setMember(null); return; }
    const updated = getMembers().find((m) => m.id === id) ?? null;
    setMember(updated);
  }, []);

  return (
    <MemberContext.Provider value={{ member, login, logout, refresh }}>
      {children}
    </MemberContext.Provider>
  );
}

export const useMember = () => useContext(MemberContext);
