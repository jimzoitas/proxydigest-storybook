import{j as o,r}from"./iframe-CW8N-ZDm.js";/* empty css                      */import{B as v}from"./button-qifuFSx9.js";import{I as x}from"./input-BTmHrL-T.js";import{M as h}from"./modal-core-CtLcF4qB.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CPl3nq6z.js";import"./useRender-1NdiA3-x.js";import"./useRenderElement-BJKRzlYf.js";import"./Indicator-CxH7rrHa.js";import"./cn-a2cGjBH1.js";import"./Button-DJlac4K2.js";import"./useButton-D5jCTVYw.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CR0RURkk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dsfehicr.js";import"./createLucideIcon-DDD8KkRr.js";import"./field-presentation-D1pjxssZ.js";/* empty css                    */import"./composed-surface-SNTH8WSk.js";import"./dialog-BgMOGwWS.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DIeYtmch.js";import"./overlay-events-iQw7wGr9.js";import"./as-child-button-D0dsfaF4.js";import"./AlertDialogTrigger-CA0Fxg3a.js";import"./DialogTrigger-C95unBBQ.js";import"./useOpenInteractionType-Cv3tsY4x.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DXq4-qQ9.js";import"./useOnMount-C6NUBQeL.js";import"./useAnimationFrame-Dky7cEq1.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-C-A2caCO.js";import"./index-CXoLH3X3.js";import"./index-D7x_xPnY.js";import"./reason-parts-Cg-S9_s3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Ge6leiZY.js";import"./with-selector-C95GG46C.js";import"./useValueAsRef-DaIpz7dg.js";import"./FloatingRootStore-COmg76_y.js";import"./useOpenChangeComplete-Pw57b6t0.js";import"./useTransitionStatus-BXIBLmGE.js";import"./useValueChanged-B3VxAVkT.js";import"./store-BRRSGkP8.js";import"./useBaseUiId-wGG5l8Ls.js";import"./composite-DrRmP47D.js";import"./inertValue-Cd50due_.js";import"./usePopupHandleStore-BqqJcEqo.js";import"./DialogRoot-BlfMeCGV.js";import"./x-DkFJ1CPL.js";import"./popover-j1iV9hlv.js";import"./overlay-anchored-DBy9mw5r.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-BevGyewk.js";import"./safePolygon-DymZ6iq9.js";import"./useFocus-CuKOBHuF.js";import"./FloatingPortalLite-BCuhYcAJ.js";import"./usePositioner-7Qf8HLZb.js";import"./DirectionContext-D35RZei5.js";import"./PopoverPopup-BpgUphct.js";import"./useTriggerFocusGuards-BlIknYSr.js";import"./useTriggerSwitchTransition-C_16HJtq.js";import"./useAnchoredPopupScrollLock-BK_ROZhS.js";import"./ToolbarRootContext-Cv-ubsaE.js";import"./PreviewCardPopup-DqDNG0GM.js";import"./use-group-length-SWHxKxJz.js";import"./useTranslation-CAml8r8M.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
