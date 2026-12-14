import{j as e,r as m}from"./iframe-Cp_sHRq3.js";import{A as v,a as B,b as C}from"./ai-composer-DWLc87tI.js";import{P as R,a as E,b as k}from"./prompt-input-qBGuIBse.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-CfN5QcVu.js";import"./preload-helper-PPVm8Dsz.js";import"./button-h1w3e3I-.js";import"./indicator-CAjBtBRZ.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-ByVFBI5d.js";import"./useButton-BJyDTRDn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BrSAgmqV.js";import"./useRenderElement-BLf1H7vI.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CWXd41I_.js";import"./createLucideIcon-DLHfsfLR.js";import"./square-BO9oTxCg.js";import"./arrow-up-pU23DkqK.js";import"./select-BLIJhbwp.js";/* empty css                    */import"./chevron-down-d3xmwFG8.js";import"./floating-BNEmHnI0.js";import"./check-BWd6wJCs.js";import"./icon-DG8VlV_m.js";import"./SelectSeparator-C90_2EIu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DHJZcT95.js";import"./reason-parts-OyOrnHTE.js";import"./FloatingRootStore-C5AEVfDp.js";import"./useOpenChangeComplete-D-P_4xD7.js";import"./index-DzAoa-A8.js";import"./index-BEIb6dEt.js";import"./useAnimationFrame-Bvg3N5kf.js";import"./useOnMount-Co2MH6RN.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-ppjwMVST.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CbN2exqg.js";import"./with-selector-CTJvd00K.js";import"./useTimeout-CDglJLiK.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CwLH58ti.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BNdYV6BB.js";import"./useValueAsRef-BI9jorix.js";import"./useSetFieldFocused-DQcTkZW7.js";import"./useBaseUiId-I7iAphPN.js";import"./getPseudoElementBounds-DqspS2nn.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-c_6qHEap.js";import"./useOpenInteractionType-DINnVki6.js";import"./useTypeahead-BrkbU1ZP.js";import"./inertValue-fJAo3mFH.js";import"./CompositeList-BqjA8Yy1.js";import"./useCompositeListItem-BUHTgY36.js";import"./usePositioner-BtZo0w7u.js";import"./DirectionContext-BVLYhRB5.js";import"./useAnchoredPopupScrollLock-0MrDCFrk.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CNb_3ac-.js";import"./composite-DrRmP47D.js";import"./CSPContext-CKTSVwDE.js";import"./sparkles-B9iCpUWv.js";import"./text-DD4LQ14b.js";import"./useRender-DTSzhKjJ.js";import"./paperclip-e4N1ueR9.js";import"./plus-B5cNYeY_.js";import"./book-open-CiS3INFv.js";import"./book-B7rsxz3I.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-CEXk40yA.js";import"./TooltipProvider-DvSNB9kd.js";import"./store-DV-dZYOu.js";import"./safePolygon-BJNTA7eB.js";import"./useFocus-CxGRqt1L.js";import"./usePopupHandleStore-JlAm-gD5.js";import"./FloatingPortalLite-BVdTHKrU.js";import"./textarea-DkkIkPVd.js";import"./menu-parts-CWSe6ohV.js";import"./chevron-right-BmsPwwp0.js";import"./circle-Bnhhx7VP.js";import"./MenuSubmenuTrigger-D654ZoyQ.js";import"./useTriggerSwitchTransition-BP7jll65.js";import"./getHighlightReason-CCGNS9dy.js";import"./Separator-D12HHU-m.js";import"./input-BwFN8bqH.js";import"./Input-DEO7yH8B.js";import"./MenuList-DQ04JKiV.js";import"./CompositeItem-DPwCSbZz.js";import"./useCompositeItem-CdQvvfoC.js";import"./useTriggerFocusGuards-BoflbTy-.js";import"./filter-Bf3DTqYg.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-C_OXIx8P.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    isSubmitting: true,
    fill: "gradient"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <HomeControlsExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const overlays = within(canvasElement.ownerDocument.body);
    const message = canvas.getByRole("textbox", {
      name: "Message"
    });
    const send = canvas.getByRole("button", {
      name: labels.send
    });
    await expect(send).toBeDisabled();
    await userEvent.type(message, "Draft a recipe");
    await expect(send).toBeEnabled();
    // Portable stories run without a rendered stylesheet in jsdom.
    if (canvasElement.ownerDocument.fonts) {
      await expect(getComputedStyle(send).backgroundImage).toContain("linear-gradient(");
    }
    await userEvent.click(canvas.getByRole("button", {
      name: "Attach files"
    }));
    await expect(await overlays.findByRole("menuitem", {
      name: "Upload a file"
    })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    const select = canvas.getByRole("combobox", {
      name: "Select an agent"
    });
    await userEvent.click(select);
    await userEvent.click(await overlays.findByRole("option", {
      name: "Regulatory"
    }));
    await expect(select).toHaveTextContent("Regulatory");
    await expect(message).toHaveValue("Draft a recipe");
    await userEvent.click(send);
    const stop = await canvas.findByRole("button", {
      name: labels.stop
    });
    await expect(message).toHaveValue("");
    await userEvent.click(stop);
    await expect(canvas.getByRole("button", {
      name: labels.send
    })).toBeDisabled();
  }
}`,...b.parameters?.docs?.source}}};const Ct=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Ct as __namedExportsOrder,Bt as default};
