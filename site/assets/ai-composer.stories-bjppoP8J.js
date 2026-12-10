import{j as e,r as m}from"./iframe-B8jzEEzP.js";import{A as v,a as B,b as C}from"./ai-composer-BYfbZ1Aw.js";import{P as R,a as E,b as k}from"./prompt-input-BWoQHUCf.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-DHXdIC0K.js";import"./preload-helper-PPVm8Dsz.js";import"./button-5uQeoqa_.js";import"./indicator-A3a8zbb4.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-GZEhTCyI.js";import"./useButton-CIQIUuJy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DP8rCvI3.js";import"./useRenderElement-QMcY6A5A.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CgZY5l7m.js";import"./createLucideIcon-Br48GKQ4.js";import"./square-CysKwR3T.js";import"./arrow-up-C7BqtcfH.js";import"./select-xVvH_uPz.js";/* empty css                    */import"./chevron-down-BCpVicWm.js";import"./floating-BNEmHnI0.js";import"./check-D-qomAHU.js";import"./icon-6sMEKquX.js";import"./SelectSeparator-DUyTOYfM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DMeVybBV.js";import"./reason-parts-C9JTGsHr.js";import"./FloatingRootStore-C6vwVA4m.js";import"./useOpenChangeComplete-D2qjDoOM.js";import"./index-CejId_kJ.js";import"./index-CIWUis4P.js";import"./useAnimationFrame-B8YxL7sD.js";import"./useOnMount-DvFn4yYb.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DLIC2IOd.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BBcmYiMU.js";import"./with-selector-BUXQ-0EO.js";import"./useTimeout-By9DTCiv.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DmmDBWVP.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-D01nmwDE.js";import"./useValueAsRef-DgNcL15k.js";import"./useLabelableId-CVv-B8ol.js";import"./useBaseUiId-vfe6kHmP.js";import"./getPseudoElementBounds-aV5sWvnT.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-h-cXGPMK.js";import"./useOpenInteractionType-DVTXAM-X.js";import"./useTypeahead-CdDWugPp.js";import"./inertValue-PvHm3CxS.js";import"./CompositeList-CC5xgwMX.js";import"./useCompositeListItem-ApTPOavE.js";import"./usePositioner-C28iCmjI.js";import"./DirectionContext-CBrjYQSS.js";import"./useAnchoredPopupScrollLock-C_ScIf-_.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-EK8DYDBW.js";import"./composite-DrRmP47D.js";import"./CSPContext-DcWDkT_g.js";import"./sparkles-DL9SllqH.js";import"./text-CJoXEg_6.js";import"./useRender-Bo8AHMLe.js";import"./paperclip-Dc6XU6Ek.js";import"./plus-M_lu6OZ3.js";import"./book-open-CrI81Cw3.js";import"./book-CbthiG7O.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-CgTat1Pl.js";import"./TooltipProvider-B0UlEd7j.js";import"./store-BSVduPqv.js";import"./safePolygon-DW7PA3e6.js";import"./useFocus-BNPKCXtV.js";import"./usePopupHandleStore-DMuh8Uu0.js";import"./FloatingPortalLite-Do2padwe.js";import"./textarea-CKdS_IjF.js";import"./menu-parts-tKd1E-mo.js";import"./chevron-right-CC5Cw75v.js";import"./circle-DZAEcXu5.js";import"./MenuSubmenuTrigger-tzKTDZwf.js";import"./useTriggerSwitchTransition-DTVdKJYb.js";import"./getHighlightReason-DYxdfuhu.js";import"./Separator-LxuqF4jg.js";import"./input-kddOqoWN.js";import"./Input-CD8VcPyQ.js";import"./MenuList-BtL5cyyT.js";import"./CompositeItem-DNsowLmF.js";import"./useCompositeItem-DINZyCEj.js";import"./useTriggerFocusGuards-DK1UZUY0.js";import"./filter-XJMfGpR1.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CvkALAEh.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
