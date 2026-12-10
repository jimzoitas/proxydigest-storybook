import{j as e,r as m}from"./iframe-D52HIzNA.js";import{A as v,a as B,b as C}from"./ai-composer-qFvdFeQE.js";import{P as R,a as E,b as k}from"./prompt-input-CsvcqNbu.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-CCzukXVd.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DZGqieLY.js";import"./indicator-BvaeEwGa.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-RFZ5MTK8.js";import"./useButton-SXOSi1lZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-A2kRieax.js";import"./useRenderElement-3P22fAui.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-D7fMcG78.js";import"./createLucideIcon-5wMADCNS.js";import"./square-BMyU2Ezx.js";import"./arrow-up-ErShMBXm.js";import"./select-XCjPHhWa.js";/* empty css                    */import"./chevron-down-DmGc2whG.js";import"./floating-BNEmHnI0.js";import"./check-Vv99jh2x.js";import"./icon-DQbJTSP5.js";import"./SelectSeparator-Br_ytPla.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-eENfp-kt.js";import"./reason-parts-BNGTHD7g.js";import"./FloatingRootStore-C6OqcoIE.js";import"./useOpenChangeComplete-k0Aat7aG.js";import"./index-UBGslRZB.js";import"./index-C4sQyWl-.js";import"./useAnimationFrame-CZqsNbwH.js";import"./useOnMount-rNbKPzy4.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CGFEybf3.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BC_cRVGU.js";import"./with-selector-C7sZOiS8.js";import"./useTimeout-BpXq7kct.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DcFHpfdx.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DspEBZEO.js";import"./useValueAsRef-DF-bMjg5.js";import"./useLabelableId-gVeLlRqS.js";import"./useBaseUiId-BK4dNp5-.js";import"./getPseudoElementBounds-CPph7EZ_.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BdHyllZK.js";import"./useOpenInteractionType-mAH4Dv7C.js";import"./useTypeahead-BiQ5C132.js";import"./inertValue-B5_nbqQ5.js";import"./CompositeList-CgOzfJkF.js";import"./useCompositeListItem-DeeRpk8L.js";import"./usePositioner-ChNBaPSy.js";import"./DirectionContext-DslVTnxo.js";import"./useAnchoredPopupScrollLock-CN_cBgHJ.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DLugN4tM.js";import"./composite-DrRmP47D.js";import"./CSPContext-CJzDozMG.js";import"./sparkles-DwQPhpTm.js";import"./text-CLbEAE_X.js";import"./useRender-BznO1try.js";import"./plus-BQAVhV7e.js";import"./book-open-C02rHHSE.js";import"./book-Blk-Imfj.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-SULM0j3-.js";import"./TooltipProvider-XEd42Q9R.js";import"./store-DPSiH-yg.js";import"./safePolygon-BQYilgtJ.js";import"./useFocus-D1DV0HPM.js";import"./usePopupHandleStore-lKBAt78W.js";import"./FloatingPortalLite-DWDg53cc.js";import"./textarea-ClvLddHT.js";import"./menu-parts-BRfDKTbf.js";import"./chevron-right-BzRhXmJS.js";import"./circle-CqGwdZ1z.js";import"./MenuSubmenuTrigger-DI84-cyf.js";import"./useTriggerSwitchTransition-LkCmisKy.js";import"./getHighlightReason-B-PTceq3.js";import"./Separator-BF0gcUX3.js";import"./input-8mWCOsmw.js";import"./Input-BD0RLyQL.js";import"./MenuList-0agjQkd6.js";import"./CompositeItem-Debdgvdm.js";import"./useCompositeItem-Di-XLwvM.js";import"./useTriggerFocusGuards-13AOvvkg.js";import"./filter-COVbulRU.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-B-uPbPqY.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
