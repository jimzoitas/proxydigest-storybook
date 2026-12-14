import{j as o,r}from"./iframe-QA_uH5ti.js";/* empty css                      */import{B as v}from"./button-DQ8xzdai.js";import{I as x}from"./input-B_q9Kprq.js";import{M as h}from"./modal-core-x4YQfCBQ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DYSZR-Ac.js";import"./useRender-B9h78jZw.js";import"./useRenderElement-KWb7kbHj.js";import"./Indicator-kJl1uhdE.js";import"./cn-a2cGjBH1.js";import"./Button-BM318uSE.js";import"./useButton-DULcxPk2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B6jtr4uM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DdaUUCN2.js";import"./createLucideIcon-C3HJnK86.js";import"./field-presentation-Bf7xjK0k.js";/* empty css                    */import"./composed-surface-ClG1CdEL.js";import"./dialog-DjzWrLq9.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-zx31VK8T.js";import"./overlay-events-CoPnQEj1.js";import"./as-child-button-BlIPlXbE.js";import"./AlertDialogTrigger-fIX6LvRL.js";import"./DialogTrigger-DkvVNQXd.js";import"./useOpenInteractionType-wPoPcz80.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DIFyUuCx.js";import"./useOnMount-Dfaujq5s.js";import"./useAnimationFrame-D2VCA1Sk.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-VZOlHBrS.js";import"./index-DcivGqGb.js";import"./index-BRi4IfvX.js";import"./reason-parts-CXwUG9Zh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DYEKQTXb.js";import"./with-selector-b5ioj3Le.js";import"./useValueAsRef-DJtOfgo9.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Dy9eYE6r.js";import"./useOpenChangeComplete-GLU7WWyb.js";import"./useTransitionStatus-Cy4aUdn6.js";import"./useValueChanged-OZqZjjIl.js";import"./store-DAzCLES7.js";import"./useBaseUiId-DnBRXq-4.js";import"./composite-DrRmP47D.js";import"./inertValue-CnLGZ1Vx.js";import"./usePopupHandleStore-QAhy7q_r.js";import"./DialogRoot-CpGgzWmy.js";import"./x-BcJGO_P2.js";import"./popover-D0NaUcXi.js";import"./overlay-anchored-D2hp808P.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-D52bxFSD.js";import"./safePolygon-CWIlHljm.js";import"./useFocus-C2mK4BDQ.js";import"./FloatingPortalLite-DHh77jDt.js";import"./usePositioner-C17let4o.js";import"./DirectionContext-DTKz_Co1.js";import"./PopoverPopup-DgMStdG2.js";import"./useTriggerFocusGuards-C1my4hwE.js";import"./useTriggerSwitchTransition-JiYm8lXp.js";import"./useAnchoredPopupScrollLock-Bb_Vv-OH.js";import"./ToolbarRootContext-DIJdO99u.js";import"./PreviewCardPopup-B8ZkvLB3.js";import"./use-group-length-BvOvbkED.js";import"./useTranslation-CZ6qJK-w.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const Ke=["Playground","InitiallyOpen","SubmitAndCancel"];export{c as InitiallyOpen,p as Playground,d as SubmitAndCancel,Ke as __namedExportsOrder,qe as default};
