import{j as e,r as m}from"./iframe-D8FNQgxf.js";import{A as v,a as B,b as C}from"./ai-composer-BHuSorsb.js";import{P as R,a as E,b as k}from"./prompt-input-MNEoT7jx.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-CoGHLNvi.js";import"./preload-helper-PPVm8Dsz.js";import"./button-B4lR2rJN.js";import"./indicator-B8vXzlEJ.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-CmEbQeKU.js";import"./useButton-C2XSa-da.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D1RB0dzU.js";import"./useRenderElement-BO4PJQui.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-pQEcPhxN.js";import"./createLucideIcon-CGR1Q9zB.js";import"./square-CuNJMpVq.js";import"./arrow-up-Djba0duM.js";import"./select-DjM0paCc.js";/* empty css                    */import"./chevron-down-BENjvgwq.js";import"./floating-BNEmHnI0.js";import"./check-BeK-hmrH.js";import"./icon-C3O8SYYZ.js";import"./SelectSeparator-DFVuLPlA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-qURaSOF6.js";import"./reason-parts-CVoeFi1e.js";import"./FloatingRootStore-DscUMh4G.js";import"./useOpenChangeComplete-G4mCNxQT.js";import"./index-CJH8hT2g.js";import"./index-Pi21pPNA.js";import"./useAnimationFrame-E7kvnAU4.js";import"./useOnMount-CJNdQ3_g.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DvAR2Iu1.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ClJkr2Fz.js";import"./with-selector-B2FOxClz.js";import"./useTimeout-CosnqtH5.js";import"./useTransitionStatus-Dk4sKdCE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CsnQJeCf.js";import"./useValueAsRef-Ba0i8lPe.js";import"./useSetFieldFocused-C-2g2SIa.js";import"./useBaseUiId-8-y_KJNT.js";import"./getPseudoElementBounds-CmPZYiyG.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Sr4wmEQV.js";import"./useOpenInteractionType-CbSndmAW.js";import"./useTypeahead-CIoNj2-s.js";import"./inertValue-pZGyyqyA.js";import"./CompositeList-ClU7f7rB.js";import"./useCompositeListItem-CU3_54sk.js";import"./usePositioner-ZqYVIsRV.js";import"./DirectionContext-CQsR29Ip.js";import"./useAnchoredPopupScrollLock-BaJ6l-z1.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BSxkwgb5.js";import"./composite-DrRmP47D.js";import"./CSPContext-mSra--W9.js";import"./sparkles-BsIca7Po.js";import"./text-vU0wctBt.js";import"./tooltip-DmN2K7dZ.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BXz3v6JZ.js";import"./store-CMZ042Xx.js";import"./safePolygon-C51KduxO.js";import"./useFocus-BHfZJB_Q.js";import"./usePopupHandleStore-BMlT8C6J.js";import"./FloatingPortalLite-z2Bnv2Yp.js";import"./useRender-m0vEKkkW.js";import"./paperclip-B8UyNd0f.js";import"./plus-CCLYGhhD.js";import"./book-open-BoDwaeh6.js";import"./book-BtOffRzr.js";import"./textarea-BUSKWTVX.js";import"./menu-parts-DOIcigaR.js";import"./chevron-right-DGNsUwcg.js";import"./circle-DDdmn-j3.js";import"./MenuSubmenuTrigger-qtWbCWjf.js";import"./useTriggerSwitchTransition-DZJaOhB6.js";import"./getHighlightReason-OSqN8nM_.js";import"./Separator-DVsnBrHz.js";import"./input-CaPk3_OW.js";import"./Input-B6rovOLh.js";import"./MenuList-DsJq0Cx3.js";import"./CompositeItem-rTbBl6lt.js";import"./useCompositeItem-CgMv-CrM.js";import"./useTriggerFocusGuards-CgbmiY9v.js";import"./filter-CKeYKWUO.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-I_u76n0c.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
