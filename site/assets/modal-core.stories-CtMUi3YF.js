import{j as o,r}from"./iframe-BBISzmCI.js";/* empty css                      */import{B as v}from"./button-1WY-1aku.js";import{I as x}from"./input-Fx19zyik.js";import{M as h}from"./modal-core-DhFM3df3.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CJ1BBhYo.js";import"./useRender-D5pxNUx1.js";import"./useRenderElement-wfMbnF1W.js";import"./Indicator-BHG5WBcS.js";import"./cn-a2cGjBH1.js";import"./Button-JaNEqThB.js";import"./useButton-TGvxt90D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-K9V8E-lb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DDITVl-3.js";import"./createLucideIcon-D50Xmh0v.js";import"./field-presentation-B3T_mAAh.js";/* empty css                    */import"./composed-surface-CJnLH3pO.js";import"./dialog-DC3wb0bb.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BLYBrMI2.js";import"./overlay-events-DF1_HJqr.js";import"./as-child-button-CZPZyBGe.js";import"./AlertDialogTrigger-CeaDc2_7.js";import"./DialogTrigger-C1-ye1r5.js";import"./useOpenInteractionType-BXiGD8up.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-D3SxpvOQ.js";import"./useOnMount-BYuI2ix4.js";import"./useAnimationFrame-c7pv5sj5.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Bb1K8Hvp.js";import"./index-C83iShbw.js";import"./index-DRdgurV_.js";import"./reason-parts-CFO_jWR0.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BJdr7SDW.js";import"./with-selector-CUXCYE9F.js";import"./useValueAsRef-DD6NltCK.js";import"./FloatingRootStore-CGlYY8rR.js";import"./useOpenChangeComplete-BSeGJYrr.js";import"./useTransitionStatus-BH9lDyop.js";import"./useValueChanged-DHm8UtBL.js";import"./store-PpR6QJfq.js";import"./useBaseUiId-DG92bvco.js";import"./composite-DrRmP47D.js";import"./inertValue-DMeClmT9.js";import"./usePopupHandleStore-Dri5qEKt.js";import"./DialogRoot-DrkrAN4w.js";import"./x-Dj65AL25.js";import"./popover-B8hq3C5V.js";import"./overlay-anchored-Z3y-P64O.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-BZBe7xgk.js";import"./safePolygon-Cj1t88F1.js";import"./useFocus-CWsz9ea7.js";import"./FloatingPortalLite-Boa3lr_3.js";import"./usePositioner-CCmMOhSP.js";import"./DirectionContext-CiKaytIZ.js";import"./PopoverPopup-1ZbgqLgm.js";import"./useTriggerFocusGuards-Cssjfa7u.js";import"./useTriggerSwitchTransition-BQk2s7FT.js";import"./useAnchoredPopupScrollLock-NqY1SE6R.js";import"./ToolbarRootContext-7bK4gPkt.js";import"./PreviewCardPopup-DYY6BQi9.js";import"./use-group-length-D0XPn9zE.js";import"./useTranslation-C4qGKgEA.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
