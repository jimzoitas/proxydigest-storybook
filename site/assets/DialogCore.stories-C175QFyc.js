import{j as t,r as y}from"./iframe-BYpAoB9D.js";/* empty css                      */import{B as b}from"./button-DvWhLTwo.js";import{D as h}from"./dialog-core-CCRVMFtb.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-xtass3z_.js";import"./useRender-Dd6tTl_H.js";import"./useRenderElement-GpeqIV8F.js";import"./Indicator-BG2AWeiQ.js";import"./cn-a2cGjBH1.js";import"./Button-DcBo1mpd.js";import"./useButton-CHKdSRLE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BgAPoJvs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BQdQ5Qnc.js";import"./createLucideIcon-CMvDxk2H.js";/* empty css                            */import"./dialog-DCF4Py9n.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-bXJQ1q6y.js";import"./overlay-events-CvKlJ7Ym.js";import"./as-child-button-Dk8pkd2q.js";import"./AlertDialogTrigger-IsZG1gPs.js";import"./DialogTrigger-CA-jMCqm.js";import"./useOpenInteractionType-CC_KUCIM.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BPuS_Jw8.js";import"./useOnMount-D-0M1rid.js";import"./useAnimationFrame-DNqlo5CN.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-mhlZQ2k5.js";import"./index-D8IHKqZS.js";import"./index-B6Y45I1G.js";import"./reason-parts-Bh8lrvnU.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BrWcsBHw.js";import"./with-selector-DDN2ZIsQ.js";import"./useValueAsRef-DIUZOM9e.js";import"./FloatingRootStore-B9jB5erW.js";import"./useOpenChangeComplete-D6qufJF8.js";import"./useTransitionStatus-DDpov-BE.js";import"./useValueChanged-BiZbaImI.js";import"./store-BNlEwhbk.js";import"./useBaseUiId-BGvFe0E5.js";import"./composite-DrRmP47D.js";import"./inertValue-BaW1TAh7.js";import"./usePopupHandleStore-DvPPeho2.js";import"./DialogRoot-Ct4_5hJ9.js";import"./x-oyyJF-lw.js";import"./useTranslation-LPpS4SLI.js";const{expect:r,userEvent:i,waitFor:w,within:a}=__STORYBOOK_MODULE_TEST__;function C(e){const[n,o]=y.useState(e.open??!1),[v,s]=y.useState("No action selected.");return y.useEffect(()=>o(e.open??!1),[e.open]),t.jsxs("div",{className:"pf-story-regular-stack",children:[t.jsx(h,{...e,open:n,onOpenChange:c=>{o(c),e.onOpenChange?.(c)},onConfirm:async()=>{try{await e.onConfirm(),s("Confirmed.")}catch(c){throw s("Confirmation failed. Try again or cancel."),c}},onCancel:()=>{e.onCancel?.(),s("Cancelled.")},secondaryAction:e.secondaryAction&&{...e.secondaryAction,onClick:async()=>{await e.secondaryAction?.onClick(),s("Secondary action completed.")}},children:t.jsx(b,{children:"Open confirmation"})}),t.jsx("p",{role:"status",className:"pf-story-note",children:v})]})}const xe={title:"Components/Overlays/Confirmation Dialog",component:h,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"DialogCore supplies a title, description, optional body, and cancel/confirm actions. It supports a trigger or controlled open/onOpenChange pair. Async confirmation keeps the dialog busy until completion; rejected confirmation leaves it open. A secondary action closes after settling, including rejection. isLoading disables both actions and blocks Escape/outside dismissal. The host owns any success/error feedback; these examples report completed actions below the trigger."}}},args:{title:"Remove draft?",description:"This draft will be removed from the current collection.",confirmLabel:"Remove draft",cancelLabel:"Keep draft",confirmVariant:"destructive",isLoading:!1,open:!1,onConfirm:()=>{}},argTypes:{title:{control:"text"},description:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},confirmVariant:{control:"select",options:["default","destructive"]},isLoading:{control:"boolean"},open:{control:"boolean"},children:{control:!1},body:{control:!1},secondaryAction:{control:!1},onConfirm:{action:"confirm"},onCancel:{action:"cancel"},onOpenChange:{action:"open changed"}},render:e=>t.jsx(C,{...e})},l={},d={args:{title:"Publish changes?",description:"Make this draft available to your team.",confirmLabel:"Publish",confirmVariant:"default"}},m={args:{body:t.jsx("p",{className:"pf-story-dialog-core-result",children:"Recipe: Oat drink · Last edited today"}),secondaryAction:{label:"Archive instead",onClick:()=>{}}}},p={args:{isLoading:!0},parameters:{docs:{description:{story:"Open the dialog to inspect the externally controlled busy state. Turn isLoading off in Controls to release the actions."}}}},u={args:{onConfirm:()=>new Promise(e=>{setTimeout(e,700)})},play:async({canvasElement:e})=>{const n=a(e);await i.click(n.getByRole("button",{name:"Open confirmation"}));const o=a(await a(document.body).findByRole("dialog"));await i.click(o.getByRole("button",{name:"Remove draft"})),await r(o.getByRole("button",{name:"Keep draft"})).toBeDisabled(),await w(()=>r(n.getByRole("status")).toHaveTextContent("Confirmed.")),await r(a(document.body).queryByRole("dialog")).toBeNull()}},f={render:e=>t.jsx(h,{...e,open:void 0,onOpenChange:void 0,children:t.jsx(b,{children:"Open uncontrolled dialog"})})},g={args:{onConfirm:()=>{throw new Error("Fixture action failed")}},play:async({canvasElement:e})=>{const n=a(e);await i.click(n.getByRole("button",{name:"Open confirmation"}));const o=a(await a(document.body).findByRole("dialog"));await i.click(o.getByRole("button",{name:"Remove draft"})),await w(()=>r(n.getByRole("status",{hidden:!0})).toHaveTextContent("Confirmation failed.")),await r(o.getByRole("button",{name:"Keep draft"})).toBeEnabled(),await i.click(o.getByRole("button",{name:"Keep draft"}))}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
