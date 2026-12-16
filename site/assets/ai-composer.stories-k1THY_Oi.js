import{j as e,r as m}from"./iframe-CBFBASTT.js";import{A as v,a as B,b as C}from"./ai-composer-CB1DvaQS.js";import{P as R,a as E,b as k}from"./prompt-input-B9ffob0J.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-DbJhRklG.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CMWZ_94h.js";import"./indicator-B81RxG-Z.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-7ZP8TOii.js";import"./useButton-C7LhZ1wn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Coo2ZGp-.js";import"./useRenderElement-D0RNHffh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DaAvVsAs.js";import"./createLucideIcon-CLSovulM.js";import"./square-CH1hHqRH.js";import"./arrow-up-DMF987JV.js";import"./select-DoMZnN4b.js";/* empty css                    */import"./chevron-down-BkhA2iKK.js";import"./floating-BNEmHnI0.js";import"./check-4P9KRppw.js";import"./icon-D-UOdXuv.js";import"./SelectSeparator-CAu93p4W.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BDWVNo_S.js";import"./reason-parts-Db9EcnzK.js";import"./FloatingRootStore-B_lrpcYk.js";import"./useOpenChangeComplete-D7HkGxRA.js";import"./index-DkjV9x0V.js";import"./index-C0LP1Lar.js";import"./useAnimationFrame-CI5C8O8l.js";import"./useOnMount-sxZUuf2z.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-ByXrNI9n.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DX_AmNoy.js";import"./with-selector-DRq93-o4.js";import"./useTimeout-7RhhU_wR.js";import"./useTransitionStatus-BlrcH0f8.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-u-ZUXr4o.js";import"./useValueAsRef-O51JXI4l.js";import"./useSetFieldFocused-B2lpmqMl.js";import"./useBaseUiId-WLWqp5mb.js";import"./getPseudoElementBounds-B_C2hL3Y.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BLDkH38B.js";import"./useOpenInteractionType-CAj_N_Zk.js";import"./useTypeahead-CT5oRpwc.js";import"./inertValue-DYqCGM5y.js";import"./CompositeList-sua_wDc8.js";import"./useCompositeListItem-n_Ttc3gs.js";import"./usePositioner-DS4RpLp3.js";import"./DirectionContext-GW0Lu9Zd.js";import"./useAnchoredPopupScrollLock-ZkkGPjVM.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-B8ycHO8G.js";import"./composite-DrRmP47D.js";import"./CSPContext-yuux5l3f.js";import"./sparkles-tCQvrWoK.js";import"./text-Vq5n0bTI.js";import"./tooltip-CxLc__m7.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CcigYuOh.js";import"./store-eSj2gryD.js";import"./safePolygon-jC_8czbS.js";import"./useFocus-egyOfxpG.js";import"./usePopupHandleStore-DZSTibqD.js";import"./FloatingPortalLite-cQ3o8bat.js";import"./useRender-Dl2fNLBo.js";import"./paperclip-WIPaA7Ao.js";import"./plus-DASUE-Et.js";import"./book-open-TqDfQPj7.js";import"./book-DpYrHPJk.js";import"./textarea-RoFe1tFb.js";import"./menu-parts-S30Ntys1.js";import"./chevron-right-BexHbsSY.js";import"./circle-qflPydoo.js";import"./MenuSubmenuTrigger-DJFfwKGc.js";import"./useTriggerSwitchTransition-CncJfZgm.js";import"./getHighlightReason-D_NHDQpU.js";import"./Separator-QYho3VTn.js";import"./input-CyIB_QoK.js";import"./Input-dEjfK_65.js";import"./MenuList-D5nwTnPc.js";import"./CompositeItem-CC6kUAEu.js";import"./useCompositeItem-DZiIQJ6L.js";import"./useTriggerFocusGuards-OA6r1LJc.js";import"./filter-BwT7tPyD.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CtRu_AMM.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};const Bt=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Bt as __namedExportsOrder,ht as default};
