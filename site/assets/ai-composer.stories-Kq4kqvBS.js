import{j as e,r as m}from"./iframe-net_T0jR.js";import{A as v,a as B,b as C}from"./ai-composer-CdEvkgMT.js";import{P as R,a as E,b as k}from"./prompt-input-BmbWBKvZ.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-CcLXUjQt.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Bd664ZIF.js";import"./indicator-C9QZ8Tmp.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DLI6VhVP.js";import"./useButton-uGD5l5DG.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D9kI9QX9.js";import"./useRenderElement-BKpEJYHh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DX7qnagR.js";import"./createLucideIcon-ySfb_Ts9.js";import"./square-ChwV55IZ.js";import"./arrow-up-DSIAZ1rz.js";import"./select-DzgezedG.js";/* empty css                    */import"./chevron-down-ClK835mS.js";import"./floating-BNEmHnI0.js";import"./check-BzPaAghc.js";import"./icon-LYu1-Bzr.js";import"./SelectSeparator-1mRcLQsM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator--hIP68t7.js";import"./reason-parts-CffzR5Pa.js";import"./FloatingRootStore-CbhWKFqI.js";import"./useOpenChangeComplete-CpDm3r58.js";import"./index-wTPs26Fs.js";import"./index-H0eOenwH.js";import"./useAnimationFrame-DAcPO0BP.js";import"./useOnMount-NjcTu8LR.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CbHi_Cr3.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DhkBlt-t.js";import"./with-selector-D_zzDilS.js";import"./useTimeout-DUF6Uu4t.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BdGDmEmg.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CLUYpoxv.js";import"./useValueAsRef-BJVYUQQy.js";import"./useSetFieldFocused-ETtpDEMq.js";import"./useBaseUiId-aLskPbeq.js";import"./getPseudoElementBounds-C0cg-4CR.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Dk5VUn_I.js";import"./useOpenInteractionType-BAyHUGz1.js";import"./useTypeahead-BtMIl_VM.js";import"./inertValue-6LvUQQqk.js";import"./CompositeList-ClIB_A0M.js";import"./useCompositeListItem-Cui5tORp.js";import"./usePositioner-DezxryFt.js";import"./DirectionContext-BfVZfbn1.js";import"./useAnchoredPopupScrollLock-BrF25YHd.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-puOnZfch.js";import"./composite-DrRmP47D.js";import"./CSPContext-CzIM-5Mu.js";import"./sparkles-D09MOTC0.js";import"./text-D2ZYF-Ky.js";import"./useRender-Cb00mRMY.js";import"./paperclip-_WhCQnll.js";import"./plus-CiGNjTpp.js";import"./book-open-DY8dE3O0.js";import"./book-Bj50kK7u.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-CoqI463F.js";import"./TooltipProvider-nlG-06dD.js";import"./store-Crj55sJ1.js";import"./safePolygon-gVApHBD8.js";import"./useFocus-DeNrYLOS.js";import"./usePopupHandleStore-BbEN-HKw.js";import"./FloatingPortalLite-BI2HGBhS.js";import"./textarea-B6J6J9CM.js";import"./menu-parts-Oi50ePj8.js";import"./chevron-right-QqjtFMmR.js";import"./circle-B4fbaDMu.js";import"./MenuSubmenuTrigger-lSmNq-FZ.js";import"./useTriggerSwitchTransition-Rpazw7E7.js";import"./getHighlightReason-NAau3_cf.js";import"./Separator-DAQt_Q6u.js";import"./input-DxWb2yLC.js";import"./Input-CAonSHdI.js";import"./MenuList-BoyRc7Jx.js";import"./CompositeItem-BV7tCVKV.js";import"./useCompositeItem-B77HlHUm.js";import"./useTriggerFocusGuards-Bpy1mPaE.js";import"./filter-DGjRFOPc.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-Cs-8BrA1.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
