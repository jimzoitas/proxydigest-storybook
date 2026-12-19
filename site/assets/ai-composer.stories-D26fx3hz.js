import{j as e,r as m}from"./iframe-BLEXnZ4p.js";import{A as v,a as B,b as C}from"./ai-composer-DSimCWtk.js";import{P as R,a as E,b as k}from"./prompt-input-CNUn4dbQ.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DckVL4tF.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DDLgpcJY.js";import"./indicator-B6ANGNev.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BMvogWo0.js";import"./useButton-BqyVzk3K.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Cs5u0Wjd.js";import"./useRenderElement-D2Vb2fDE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BxpHbykm.js";import"./createLucideIcon-BcDaq1cy.js";import"./square-Ct-FdZAj.js";import"./arrow-up-BmTJiYFt.js";import"./select-DmF5mGNc.js";/* empty css                    */import"./chevron-down-BQkezuRz.js";import"./floating-BNEmHnI0.js";import"./check-C_gRs_Ly.js";import"./icon-KPJuKFbx.js";import"./SelectSeparator-cKu_iUYM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-Ci0pFUMa.js";import"./reason-parts-CTB8kWYV.js";import"./FloatingRootStore-BWWfJmBg.js";import"./useOpenChangeComplete-CN9kEMpc.js";import"./index-Cxzh7Uxy.js";import"./index-BoNUMCKl.js";import"./useAnimationFrame-9eLdIaUA.js";import"./useOnMount-DP-AgE6d.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-VluJMXxH.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CQmItOW6.js";import"./with-selector-BEZpxDv5.js";import"./useTimeout-C6jTxYxE.js";import"./useTransitionStatus-KbsvHnLf.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-xuQ9tzpT.js";import"./useValueAsRef-DIxLXpZL.js";import"./useSetFieldFocused-Bup9c6iG.js";import"./useBaseUiId-8-qrmCK3.js";import"./getPseudoElementBounds-KDPSYErU.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-D6ezTF-O.js";import"./useOpenInteractionType-CPaTixCT.js";import"./useTypeahead-qWGy1Vpt.js";import"./inertValue-BU9QWpPn.js";import"./CompositeList-BWqmD0eQ.js";import"./useCompositeListItem-BUn3hdZj.js";import"./usePositioner-CqVOMerc.js";import"./DirectionContext-DHbJEhKG.js";import"./useAnchoredPopupScrollLock-CN5YHBUA.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-D-piLdxR.js";import"./composite-DrRmP47D.js";import"./CSPContext-vhl9jNX2.js";import"./sparkles-D_egTNrc.js";import"./text-DhwsktVw.js";import"./tooltip-BT5yplqi.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DLZDZJPS.js";import"./store-DAfHVHAT.js";import"./safePolygon-eCJA8h72.js";import"./useFocus-Dmm1AGoT.js";import"./usePopupHandleStore-910Mejwa.js";import"./FloatingPortalLite-sJA_DRNN.js";import"./useRender-BkQ3DGo7.js";import"./paperclip-lzKH1lo1.js";import"./plus-DZpsngSj.js";import"./book-open-YrVvRueH.js";import"./book-D1lYkMJc.js";import"./textarea-60y9CPx1.js";import"./menu-parts-DO-X0Cau.js";import"./chevron-right-BkIuOqzn.js";import"./circle-f0on--UE.js";import"./MenuSubmenuTrigger-BwW8edTq.js";import"./useTriggerSwitchTransition-Bpy5UKUu.js";import"./getHighlightReason-D32njJnG.js";import"./Separator-B7EcOMYT.js";import"./input-DCAqRuGe.js";import"./Input-CcBTCIn5.js";import"./MenuList-BLZkxyTN.js";import"./CompositeItem-IFdYRKRg.js";import"./useCompositeItem-B6Gx4t8c.js";import"./useTriggerFocusGuards-D3znLw80.js";import"./filter-PHxzA9Fh.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-Gmmfptuo.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
