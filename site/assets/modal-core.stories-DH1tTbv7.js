import{j as o,r}from"./iframe-BmFy8gx5.js";/* empty css                      */import{B as v}from"./button-B7MOjuOw.js";import{I as x}from"./input-BWeRd6bR.js";import{M as h}from"./modal-core-B2J0LnQO.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BgtoY8HU.js";import"./useRender-C1RI1sQf.js";import"./useRenderElement-BRUWmUsH.js";import"./Indicator-AUZB7aDo.js";import"./cn-a2cGjBH1.js";import"./Button-BEI8A76w.js";import"./useButton-D27Z3OPS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CMpXMOSj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BM-vnDPm.js";import"./createLucideIcon-DdAF4A4O.js";import"./field-presentation-DKG3XVDz.js";/* empty css                    */import"./composed-surface-D1njPnFX.js";import"./dialog-DECZwsVV.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BES6FVSh.js";import"./overlay-events-D0PSJZY4.js";import"./as-child-button-Czd0pmNM.js";import"./AlertDialogTrigger-OKMyzpbs.js";import"./DialogTrigger-CRHqnEid.js";import"./useOpenInteractionType-BWk5PnIl.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-CssjjJGf.js";import"./useOnMount-BomyEwcx.js";import"./useAnimationFrame-DJZ-Hyvf.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-XvlN-JED.js";import"./index-C0HSthtJ.js";import"./index-Bl0Mu4Nq.js";import"./reason-parts-Chyi0V44.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-3ar1Hagy.js";import"./with-selector-CDNp6q0B.js";import"./useValueAsRef-BJ_y1Q__.js";import"./FloatingRootStore-H7qyCmbS.js";import"./useOpenChangeComplete-jlh0XFma.js";import"./useTransitionStatus-Cy6IttdT.js";import"./useValueChanged-BtNHf73Z.js";import"./store-CUd645-I.js";import"./useBaseUiId-C8bLMbVc.js";import"./composite-DrRmP47D.js";import"./inertValue-DGzx0XV9.js";import"./usePopupHandleStore-vh2OUiQT.js";import"./DialogRoot-Bn1vPAFR.js";import"./x-bxYnASmj.js";import"./popover-Cj5FIi4i.js";import"./overlay-anchored-DuX74vK_.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-CQhoald4.js";import"./safePolygon-Cf6fROb1.js";import"./useFocus--awnJvLy.js";import"./FloatingPortalLite-D_5Htb0x.js";import"./usePositioner-BhJhsC1_.js";import"./DirectionContext-BZDtEjic.js";import"./PopoverPopup-B4SYvDOu.js";import"./useTriggerFocusGuards-BsfKUEfr.js";import"./useTriggerSwitchTransition-CtWKcz9k.js";import"./useAnchoredPopupScrollLock-Cp6rWloy.js";import"./ToolbarRootContext-CKQCJuKM.js";import"./PreviewCardPopup-Bd_u0ACG.js";import"./use-group-length-CjXeQWZA.js";import"./useTranslation-CO-LdhUb.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: 480
      }
    }
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open form modal"
    }));
    const dialog = within(await within(document.body).findByRole("dialog", {
      name: "Edit details"
    }));
    await userEvent.clear(dialog.getByRole("textbox", {
      name: "Name"
    }));
    await userEvent.type(dialog.getByRole("textbox", {
      name: "Name"
    }), "Updated title");
    await userEvent.click(dialog.getByRole("button", {
      name: "Save"
    }));
    await expect(canvas.getByText("Saved locally: Updated title")).toBeVisible();
    await expect(args.onConfirm).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", {
      name: "Open form modal"
    }));
    await userEvent.click(within(await within(document.body).findByRole("dialog", {
      name: "Edit details"
    })).getByRole("button", {
      name: "Cancel"
    }));
    await expect(args.onCancel).toHaveBeenCalled();
  }
}`,...d.parameters?.docs?.source}}};const qe=["Playground","InitiallyOpen","SubmitAndCancel"];export{c as InitiallyOpen,p as Playground,d as SubmitAndCancel,qe as __namedExportsOrder,Ve as default};
