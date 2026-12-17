import{j as e,r as m}from"./iframe-rrSocka_.js";import{A as v,a as B,b as C}from"./ai-composer-CUtDvo6B.js";import{P as R,a as E,b as k}from"./prompt-input-CREsPeXR.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DuUUpWut.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Ds6BQuGF.js";import"./indicator-DhG2Ap7G.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-MT1bCCMa.js";import"./useButton-DwAMj3wM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CE65v6or.js";import"./useRenderElement-BFObgOOW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CfA4bhB0.js";import"./createLucideIcon-BRKMT2FJ.js";import"./square-Clk4g1Sw.js";import"./arrow-up-BpffwS8D.js";import"./select-CN6SPd_Z.js";/* empty css                    */import"./chevron-down-ZhoWyczc.js";import"./floating-BNEmHnI0.js";import"./check-BDRvbqfI.js";import"./icon-r6Ym_dmH.js";import"./SelectSeparator-D4waOoyS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BQdrvbO1.js";import"./reason-parts-CICH0yrE.js";import"./FloatingRootStore-BJuPvnf1.js";import"./useOpenChangeComplete-hWzgIg0q.js";import"./index-DIg7h-xP.js";import"./index-C3GEyLXd.js";import"./useAnimationFrame-CN0VQa6R.js";import"./useOnMount-BZTwmXZB.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Bh0GOZ_3.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C_bCtbBT.js";import"./with-selector-gC4nVrun.js";import"./useTimeout-DENFLKEO.js";import"./useTransitionStatus-DdDUYgeE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DkTOp9NO.js";import"./useValueAsRef-DiRETjf5.js";import"./useSetFieldFocused-D7X_dLKR.js";import"./useBaseUiId-DeD9fSln.js";import"./getPseudoElementBounds-FtAZ_0ZW.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BCidX2_9.js";import"./useOpenInteractionType-Biqa_lGn.js";import"./useTypeahead-BWSqxdiZ.js";import"./inertValue-vsbZtLiv.js";import"./CompositeList-CzwxS2T2.js";import"./useCompositeListItem-CjlC6HBt.js";import"./usePositioner-CxiHcXbI.js";import"./DirectionContext-uCzQZ_cT.js";import"./useAnchoredPopupScrollLock-vpyl6Xjt.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BfRJLu0u.js";import"./composite-DrRmP47D.js";import"./CSPContext-qO0DjIWr.js";import"./sparkles-rBduIq7D.js";import"./text-XlirqvKZ.js";import"./tooltip-BOuFNSLh.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CFi8OVn8.js";import"./store-BNNKjPVJ.js";import"./safePolygon-71G7SXed.js";import"./useFocus-J-86Ycvi.js";import"./usePopupHandleStore-Dt8T1uC-.js";import"./FloatingPortalLite-AbTqXInH.js";import"./useRender-1-w79iKS.js";import"./paperclip-Vdaa1y_5.js";import"./plus-DVrQSa4I.js";import"./book-open-CCVu__eA.js";import"./book-BVfXOCnG.js";import"./textarea-Db_HgGKB.js";import"./menu-parts-DsxdDdHV.js";import"./chevron-right-JEsX98R2.js";import"./circle-BL6PD1EH.js";import"./MenuSubmenuTrigger-evNPihTD.js";import"./useTriggerSwitchTransition-bZpocPRi.js";import"./getHighlightReason-dC5IXElq.js";import"./Separator-CcysCmhd.js";import"./input-a0QZnj7T.js";import"./Input-DGZz8qMD.js";import"./MenuList-BB3tTEVu.js";import"./CompositeItem-XmINrPCy.js";import"./useCompositeItem-ByF3_yOv.js";import"./useTriggerFocusGuards-CSXvLRNd.js";import"./filter-DJmjCWQM.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BxQADIGT.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
