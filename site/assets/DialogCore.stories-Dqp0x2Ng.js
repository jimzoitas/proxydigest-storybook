import{j as t,r as y}from"./iframe-3L7_7LHR.js";/* empty css                      */import{B as b}from"./button-BAVbvMcJ.js";import{D as h}from"./dialog-core-CulShZ4E.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B16I6h2q.js";import"./useRender-BVWh1EBI.js";import"./useRenderElement-1Ny6Hd-v.js";import"./Indicator-DcbEPD9n.js";import"./cn-a2cGjBH1.js";import"./Button-BdJjgXau.js";import"./useButton-BYFWDpSg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dj5i0e14.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BnlduKG-.js";import"./createLucideIcon-CPNlauE0.js";/* empty css                            */import"./dialog-rwqtQG3M.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-wAn6gpsD.js";import"./overlay-events-BstHzKGe.js";import"./as-child-button-qO3U-90n.js";import"./AlertDialogTrigger-DV-SVX2M.js";import"./DialogTrigger-BYXRM0dr.js";import"./useOpenInteractionType-iJk4jckL.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-f6eFu8_n.js";import"./useOnMount-y89t_ybK.js";import"./useAnimationFrame-WAH6I_IQ.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Br5CSTVY.js";import"./index-COHnr3A7.js";import"./index-Iq1q-XVZ.js";import"./reason-parts-D2VQPsGt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-yGlQgNrO.js";import"./with-selector-BYz0uhQ3.js";import"./useValueAsRef-ClI5Jyq8.js";import"./FloatingRootStore-CzHIYt_p.js";import"./useOpenChangeComplete-B4KQrfmH.js";import"./useTransitionStatus-BLBj3FMS.js";import"./useValueChanged-t8MA0xVe.js";import"./store-D6aVZDpV.js";import"./useBaseUiId-CihZpSfI.js";import"./composite-DrRmP47D.js";import"./inertValue-Cw-4psnB.js";import"./usePopupHandleStore-b1wJatGi.js";import"./DialogRoot-zWxX0Y4w.js";import"./x-yh6IsHGE.js";import"./useTranslation-DUXJ8vls.js";const{expect:r,userEvent:i,waitFor:w,within:a}=__STORYBOOK_MODULE_TEST__;function C(e){const[n,o]=y.useState(e.open??!1),[v,s]=y.useState("No action selected.");return y.useEffect(()=>o(e.open??!1),[e.open]),t.jsxs("div",{className:"pf-story-regular-stack",children:[t.jsx(h,{...e,open:n,onOpenChange:c=>{o(c),e.onOpenChange?.(c)},onConfirm:async()=>{try{await e.onConfirm(),s("Confirmed.")}catch(c){throw s("Confirmation failed. Try again or cancel."),c}},onCancel:()=>{e.onCancel?.(),s("Cancelled.")},secondaryAction:e.secondaryAction&&{...e.secondaryAction,onClick:async()=>{await e.secondaryAction?.onClick(),s("Secondary action completed.")}},children:t.jsx(b,{children:"Open confirmation"})}),t.jsx("p",{role:"status",className:"pf-story-note",children:v})]})}const xe={title:"Components/Overlays/Confirmation Dialog",component:h,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"DialogCore supplies a title, description, optional body, and cancel/confirm actions. It supports a trigger or controlled open/onOpenChange pair. Async confirmation keeps the dialog busy until completion; rejected confirmation leaves it open. A secondary action closes after settling, including rejection. isLoading disables both actions and blocks Escape/outside dismissal. The host owns any success/error feedback; these examples report completed actions below the trigger."}}},args:{title:"Remove draft?",description:"This draft will be removed from the current collection.",confirmLabel:"Remove draft",cancelLabel:"Keep draft",confirmVariant:"destructive",isLoading:!1,open:!1,onConfirm:()=>{}},argTypes:{title:{control:"text"},description:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},confirmVariant:{control:"select",options:["default","destructive"]},isLoading:{control:"boolean"},open:{control:"boolean"},children:{control:!1},body:{control:!1},secondaryAction:{control:!1},onConfirm:{action:"confirm"},onCancel:{action:"cancel"},onOpenChange:{action:"open changed"}},render:e=>t.jsx(C,{...e})},l={},d={args:{title:"Publish changes?",description:"Make this draft available to your team.",confirmLabel:"Publish",confirmVariant:"default"}},m={args:{body:t.jsx("p",{className:"pf-story-dialog-core-result",children:"Recipe: Oat drink · Last edited today"}),secondaryAction:{label:"Archive instead",onClick:()=>{}}}},p={args:{isLoading:!0},parameters:{docs:{description:{story:"Open the dialog to inspect the externally controlled busy state. Turn isLoading off in Controls to release the actions."}}}},u={args:{onConfirm:()=>new Promise(e=>{setTimeout(e,700)})},play:async({canvasElement:e})=>{const n=a(e);await i.click(n.getByRole("button",{name:"Open confirmation"}));const o=a(await a(document.body).findByRole("dialog"));await i.click(o.getByRole("button",{name:"Remove draft"})),await r(o.getByRole("button",{name:"Keep draft"})).toBeDisabled(),await w(()=>r(n.getByRole("status")).toHaveTextContent("Confirmed.")),await r(a(document.body).queryByRole("dialog")).toBeNull()}},f={render:e=>t.jsx(h,{...e,open:void 0,onOpenChange:void 0,children:t.jsx(b,{children:"Open uncontrolled dialog"})})},g={args:{onConfirm:()=>{throw new Error("Fixture action failed")}},play:async({canvasElement:e})=>{const n=a(e);await i.click(n.getByRole("button",{name:"Open confirmation"}));const o=a(await a(document.body).findByRole("dialog"));await i.click(o.getByRole("button",{name:"Remove draft"})),await w(()=>r(n.getByRole("status",{hidden:!0})).toHaveTextContent("Confirmation failed.")),await r(o.getByRole("button",{name:"Keep draft"})).toBeEnabled(),await i.click(o.getByRole("button",{name:"Keep draft"}))}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Publish changes?",
    description: "Make this draft available to your team.",
    confirmLabel: "Publish",
    confirmVariant: "default"
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    body: <p className="pf-story-dialog-core-result">
        Recipe: Oat drink · Last edited today
      </p>,
    secondaryAction: {
      label: "Archive instead",
      onClick: () => undefined
    }
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: true
  },
  parameters: {
    docs: {
      description: {
        story: "Open the dialog to inspect the externally controlled busy state. Turn isLoading off in Controls to release the actions."
      }
    }
  }
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    onConfirm: () => new Promise<void>(resolve => {
      setTimeout(resolve, 700);
    })
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open confirmation"
    }));
    const dialog = within(await within(document.body).findByRole("dialog"));
    await userEvent.click(dialog.getByRole("button", {
      name: "Remove draft"
    }));
    await expect(dialog.getByRole("button", {
      name: "Keep draft"
    })).toBeDisabled();
    await waitFor(() => expect(canvas.getByRole("status")).toHaveTextContent("Confirmed."));
    await expect(within(document.body).queryByRole("dialog")).toBeNull();
  }
}`,...u.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => <DialogCore {...args} open={undefined} onOpenChange={undefined}>
      <Button>Open uncontrolled dialog</Button>
    </DialogCore>
}`,...f.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    onConfirm: () => {
      throw new Error("Fixture action failed");
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open confirmation"
    }));
    const dialog = within(await within(document.body).findByRole("dialog"));
    await userEvent.click(dialog.getByRole("button", {
      name: "Remove draft"
    }));
    await waitFor(() => expect(canvas.getByRole("status", {
      hidden: true
    })).toHaveTextContent("Confirmation failed."));
    await expect(dialog.getByRole("button", {
      name: "Keep draft"
    })).toBeEnabled();
    await userEvent.click(dialog.getByRole("button", {
      name: "Keep draft"
    }));
  }
}`,...g.parameters?.docs?.source}}};const Oe=["Playground","StandardAction","WithBodyAndSecondaryAction","Loading","AsyncConfirmation","UncontrolledTrigger","FailedConfirmation"];export{u as AsyncConfirmation,g as FailedConfirmation,p as Loading,l as Playground,d as StandardAction,f as UncontrolledTrigger,m as WithBodyAndSecondaryAction,Oe as __namedExportsOrder,xe as default};
