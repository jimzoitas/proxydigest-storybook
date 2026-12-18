import{j as o,r}from"./iframe-D6k73QMm.js";/* empty css                      */import{B as v}from"./button-CuQL0w_j.js";import{I as x}from"./input-CIbiyJC2.js";import{M as h}from"./modal-core-BNpoQDEk.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CoQ8frr6.js";import"./useRender-Lj5gCJuO.js";import"./useRenderElement-DLWMr79r.js";import"./Indicator-CWOPgUgm.js";import"./cn-a2cGjBH1.js";import"./Button-Cb3enDwM.js";import"./useButton-Bd7_r3dI.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-8VCqzGXI.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Cg2NAaA6.js";import"./createLucideIcon-52Hc16Tq.js";import"./field-presentation-CTX9Y_Zf.js";/* empty css                    */import"./composed-surface-FGKJB8Ir.js";import"./dialog-B8KXm6Ez.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BOnM4-_W.js";import"./overlay-events-XkVvRHMn.js";import"./as-child-button-CQbg43mK.js";import"./AlertDialogTrigger-BaH5Jl3e.js";import"./DialogTrigger-DfQcWuo3.js";import"./useOpenInteractionType-FeVgB573.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-6_PgqXpK.js";import"./useOnMount-DgOuQNCk.js";import"./useAnimationFrame-BfsboZNv.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DtOnUjMs.js";import"./index-DfV0GzNF.js";import"./index-CRaZcbcB.js";import"./reason-parts-DWHT1-1V.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-B4KGj2P0.js";import"./with-selector-Df0JNg6p.js";import"./useValueAsRef-CaeD96w0.js";import"./FloatingRootStore-BYoLQQJX.js";import"./useOpenChangeComplete-Fn1d6fBb.js";import"./useTransitionStatus-C7fwhdXF.js";import"./useValueChanged-BCK7ajwh.js";import"./store-B79kwABN.js";import"./useBaseUiId-CwyRumm4.js";import"./composite-DrRmP47D.js";import"./inertValue-CtMJa9AT.js";import"./usePopupHandleStore-Bpa3Akzr.js";import"./DialogRoot-C7gQ1_ff.js";import"./x-D9dUdEcc.js";import"./popover-BZB5BZWV.js";import"./overlay-anchored-B_5nE3uV.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-bl8ZCcll.js";import"./safePolygon-C075Vuvf.js";import"./useFocus-BM4Wq0zy.js";import"./FloatingPortalLite-mhAbl8KQ.js";import"./usePositioner-TgvubrMy.js";import"./DirectionContext-5djFap7b.js";import"./PopoverPopup-CcHaGXpn.js";import"./useTriggerFocusGuards-Bw7bFX1K.js";import"./useTriggerSwitchTransition-DLz2vs2l.js";import"./useAnchoredPopupScrollLock-Bdw3rxd9.js";import"./ToolbarRootContext-Ce47K-dZ.js";import"./PreviewCardPopup-CbQTPZFu.js";import"./use-group-length-qLfaEa-6.js";import"./useTranslation-BctwZFq9.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
