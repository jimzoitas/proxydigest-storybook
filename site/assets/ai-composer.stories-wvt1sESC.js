import{j as e,r as m}from"./iframe-B4BdfQBA.js";import{A as v,a as B,b as C}from"./ai-composer-ByFcO1NT.js";import{P as R,a as E,b as k}from"./prompt-input-f_zGBLoX.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-9Yp08kEH.js";import"./preload-helper-PPVm8Dsz.js";import"./button-B5CWaV5B.js";import"./indicator-D6nO5Nd8.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DQvJx8No.js";import"./useButton-ESafTFuD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BJpzyjzQ.js";import"./useRenderElement-CVxfnyqj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C1yNqlV4.js";import"./createLucideIcon-CzMKIvx-.js";import"./square-CF4v_nDw.js";import"./arrow-up-CmeL4uBR.js";import"./select-BTlFUgC5.js";/* empty css                    */import"./chevron-down-DEQqAdOO.js";import"./floating-BNEmHnI0.js";import"./check-CLOgDAO5.js";import"./icon-1zm6cBJx.js";import"./SelectSeparator-BWUe5PCD.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-VxJjLsE0.js";import"./reason-parts-B6X2HZDO.js";import"./FloatingRootStore-D5beu6rf.js";import"./useOpenChangeComplete-CI5Ki2y6.js";import"./index-BQgveM4f.js";import"./index-50NGX1u8.js";import"./useAnimationFrame-B676us_p.js";import"./useOnMount-CW3Z-NzT.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DptVFu7N.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cbp8w16m.js";import"./with-selector-DwY8Qywx.js";import"./useTimeout-C6gdyq4Y.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cr1CCw_v.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-zlDllrPw.js";import"./useValueAsRef-ClK0uMSB.js";import"./useSetFieldFocused-D-IUPadv.js";import"./useBaseUiId-BAnFmaxP.js";import"./getPseudoElementBounds-A85vY0od.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DPB-_xZE.js";import"./useOpenInteractionType-DKKuKR8H.js";import"./useTypeahead-C1HkpAHK.js";import"./inertValue-DNRjN2_8.js";import"./CompositeList-szyfOID_.js";import"./useCompositeListItem-MN-W6qhh.js";import"./usePositioner-VC6oJMLL.js";import"./DirectionContext-Cse_7v6S.js";import"./useAnchoredPopupScrollLock-DDQZ7-eF.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BL1zyjEU.js";import"./composite-DrRmP47D.js";import"./CSPContext-Dq6I5Gxz.js";import"./sparkles-DLQtFrwd.js";import"./text-DwwDFeOq.js";import"./useRender-DsPS58qr.js";import"./paperclip-BNlQM4vN.js";import"./plus-C8RpRARd.js";import"./book-open-C53n_Xzf.js";import"./book-1v6BF1i2.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-Chq18M0T.js";import"./TooltipProvider-D-amBeZO.js";import"./store-DZUCtK3p.js";import"./safePolygon-CQghGnZj.js";import"./useFocus-CeALA_ca.js";import"./usePopupHandleStore-msGkTmz3.js";import"./FloatingPortalLite-V8rLXEWN.js";import"./textarea-Dgv8oV-B.js";import"./menu-parts-DBMuc-Gi.js";import"./chevron-right-BKA8Vg1D.js";import"./circle-F1XGk-RX.js";import"./MenuSubmenuTrigger-D84n8XS2.js";import"./useTriggerSwitchTransition-CqoZ_UVF.js";import"./getHighlightReason-CmI3qyDA.js";import"./Separator-CjH5dH1Q.js";import"./input-BPTrC_Ej.js";import"./Input-fWKypYGv.js";import"./MenuList-CDKZiRE7.js";import"./CompositeItem-BNsCVSf8.js";import"./useCompositeItem-CRUVVbSb.js";import"./useTriggerFocusGuards-BkIyHNMB.js";import"./filter-CBzKVJ0D.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-d42As1AU.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
