import{j as e,r as m}from"./iframe-BaHxLDyn.js";import{A as v,a as B,b as C}from"./ai-composer-DT6tFzJi.js";import{P as R,a as E,b as k}from"./prompt-input-C-E-zjIV.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-BfBZ6pwj.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DOpyNWxF.js";import"./indicator-CwlPJxjo.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-4a-wU9PJ.js";import"./useButton-DuY-3va6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Btq2XAFZ.js";import"./useRenderElement-hxtVL_gF.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B8cPouG_.js";import"./createLucideIcon-D025h-zU.js";import"./square-BaUsrpf0.js";import"./arrow-up-Dst5vwbU.js";import"./select-DyyNIKZQ.js";/* empty css                    */import"./chevron-down-D-E33XJL.js";import"./floating-BNEmHnI0.js";import"./check-BiSRIR4i.js";import"./icon-D2bzlmKP.js";import"./SelectSeparator-D-WCXqZ2.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BUVdzi-g.js";import"./reason-parts-B-TgRDaL.js";import"./FloatingRootStore-DArZkkog.js";import"./useOpenChangeComplete-DmfzNaV9.js";import"./index-CgrjELQy.js";import"./index-7y2eobVw.js";import"./useAnimationFrame-BKGXsTmX.js";import"./useOnMount-SNFFyrO6.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CquZl_lo.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-9JMMWinK.js";import"./with-selector-CkzY2M-7.js";import"./useTimeout-BwWqXscp.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CoVTcmVX.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BLUQjI9N.js";import"./useValueAsRef-lMeEonKZ.js";import"./useSetFieldFocused-xLvVKXvX.js";import"./useBaseUiId-BGsVXsQm.js";import"./getPseudoElementBounds-CD9vpD6U.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-028Mc-Gg.js";import"./useOpenInteractionType-C6a26OTB.js";import"./useTypeahead-BRCPqKxz.js";import"./inertValue-rAut5wia.js";import"./CompositeList-B2jRSNs-.js";import"./useCompositeListItem-DxNLOO7c.js";import"./usePositioner-BJv2kAkx.js";import"./DirectionContext-BDdsvN_Z.js";import"./useAnchoredPopupScrollLock-Cws42siW.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Do3-SGEV.js";import"./composite-DrRmP47D.js";import"./CSPContext-B0OtpqRb.js";import"./sparkles-ol7Ax1Rh.js";import"./text-C6gftnQC.js";import"./useRender-BgpRJlMI.js";import"./paperclip-tl1j6cgA.js";import"./plus-TtlnvYqQ.js";import"./book-open-B_o8g9d_.js";import"./book-DhNpCNvw.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-DgBLmfnO.js";import"./TooltipProvider-m0deauc7.js";import"./store-B80gjRQ5.js";import"./safePolygon-Ct41Azj1.js";import"./useFocus-T1VGmixJ.js";import"./usePopupHandleStore-DFXdpWZG.js";import"./FloatingPortalLite-3PIOQS37.js";import"./textarea-DPcsk7s5.js";import"./menu-parts-CdmfaY9u.js";import"./chevron-right-BYi3gWva.js";import"./circle-tN_Rso99.js";import"./MenuSubmenuTrigger-BLcBslye.js";import"./useTriggerSwitchTransition-DRU8nOn7.js";import"./getHighlightReason-3gLfqyjx.js";import"./Separator-C4CP6FLc.js";import"./input-jF0wGk6V.js";import"./Input-pDI5fEMb.js";import"./MenuList-CTE4ecM2.js";import"./CompositeItem-BpBv7fiP.js";import"./useCompositeItem-_Fq-zblo.js";import"./useTriggerFocusGuards-Bu8M8shN.js";import"./filter-lemFfIux.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-D5bg6g36.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
