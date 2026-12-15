import{j as e,r as m}from"./iframe-CUHLA5n3.js";import{A as v,a as B,b as C}from"./ai-composer-BSy2f9YL.js";import{P as R,a as E,b as k}from"./prompt-input-Dx-j1gC2.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-BXTdsBwr.js";import"./preload-helper-PPVm8Dsz.js";import"./button-C24ETJAD.js";import"./indicator-DeHpJEwe.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Dvhri8ME.js";import"./useButton-DXYqfqRo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BO2ESdjM.js";import"./useRenderElement-BE7jofem.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CSceuMEL.js";import"./createLucideIcon-DR1t2LB9.js";import"./square-CHVCSl-H.js";import"./arrow-up-CSGz1614.js";import"./select-L0o6ZLhV.js";/* empty css                    */import"./chevron-down-DcoteXUe.js";import"./floating-BNEmHnI0.js";import"./check-BUE_-PGu.js";import"./icon-BKcXQRfZ.js";import"./SelectSeparator-BGhX9b3e.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BY_48xPM.js";import"./reason-parts-CJH9feQU.js";import"./FloatingRootStore-CCYtIsYD.js";import"./useOpenChangeComplete-N5270bBx.js";import"./index-B-bGIMrX.js";import"./index-DPIPaQ4b.js";import"./useAnimationFrame-BLcQDv82.js";import"./useOnMount-CY5FIaQ3.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-C-0XVJ5A.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-4VCqnoc_.js";import"./with-selector-CDjEsok9.js";import"./useTimeout-DhqKD_6C.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Di8tVzIZ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BtZMFxGl.js";import"./useValueAsRef-BsIQv08l.js";import"./useSetFieldFocused-BG-xgBWM.js";import"./useBaseUiId-D5Z4rB7B.js";import"./getPseudoElementBounds-BjNuHx-z.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-qc7OSVBb.js";import"./useOpenInteractionType-CESq9FT8.js";import"./useTypeahead-5JpthMSf.js";import"./inertValue-Capxxs-P.js";import"./CompositeList-DcfJGvy-.js";import"./useCompositeListItem-DiaebNfb.js";import"./usePositioner-B03p3FUt.js";import"./DirectionContext-CVS1QAYF.js";import"./useAnchoredPopupScrollLock-UZ2OBV_7.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-F_2dbiZ6.js";import"./composite-DrRmP47D.js";import"./CSPContext-CTUO5YM8.js";import"./sparkles-D_gxXFK4.js";import"./text-BwbO1JNn.js";import"./tooltip-B19eIRym.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DKVYU3eR.js";import"./store-BeiOrnmn.js";import"./safePolygon-8k7EsOXa.js";import"./useFocus-DPIb_trR.js";import"./usePopupHandleStore-B2ZbqY8z.js";import"./FloatingPortalLite-ug-csIqe.js";import"./useRender-BqRDaO4H.js";import"./paperclip-BZpctr5w.js";import"./plus-CIA7P8nl.js";import"./book-open-DsPw8vff.js";import"./book-qnsAW5d6.js";import"./textarea-DbePSwdN.js";import"./menu-parts-CMUTO6Ur.js";import"./chevron-right-DdtakmSH.js";import"./circle-I54_ab3K.js";import"./MenuSubmenuTrigger-BmDZAMBb.js";import"./useTriggerSwitchTransition-B5d-8pz5.js";import"./getHighlightReason-hVpNNawu.js";import"./Separator-D-PwOHa4.js";import"./input-7ml8-pJQ.js";import"./Input-bytcg6m-.js";import"./MenuList-DSRdFPQ3.js";import"./CompositeItem-CRV_HgKd.js";import"./useCompositeItem-CoShucMr.js";import"./useTriggerFocusGuards-Dk1Geq9E.js";import"./filter-BeT1jQpk.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BnEZLSKK.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
