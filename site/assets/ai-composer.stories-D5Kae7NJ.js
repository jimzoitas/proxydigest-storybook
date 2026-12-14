import{j as e,r as m}from"./iframe-DjqVkIGm.js";import{A as v,a as B,b as C}from"./ai-composer-HOk3VkNS.js";import{P as R,a as E,b as k}from"./prompt-input-DzKbN9c1.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-8O49my0S.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Sz4JC6ae.js";import"./indicator-C7-uf1co.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Defi7ezp.js";import"./useButton-4NjYlnvQ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DeabOPtx.js";import"./useRenderElement-U_wjagRk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DOjtDl9A.js";import"./createLucideIcon-DKsQdsZT.js";import"./square-BLZbEZcf.js";import"./arrow-up-CNfTZ-Pr.js";import"./select-DweGFpvv.js";/* empty css                    */import"./chevron-down-DggGe_Cc.js";import"./floating-BNEmHnI0.js";import"./check-iYw0pQY0.js";import"./icon-CeAE1cAh.js";import"./SelectSeparator-CPeC_Vi6.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-Bwu6PxMF.js";import"./reason-parts-CRI5ejSJ.js";import"./FloatingRootStore-DEW4EcX1.js";import"./useOpenChangeComplete-HnBiRmoV.js";import"./index-DZECthBy.js";import"./index-Dwiwsi9P.js";import"./useAnimationFrame-BpTrMx31.js";import"./useOnMount-DHidAWzD.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CyrAO9ma.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cas6M3Af.js";import"./with-selector-BeQqAkkP.js";import"./useTimeout-B4wAF9xm.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CrKzSSHL.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-B1JMmoOq.js";import"./useValueAsRef-CI0Rt5Hp.js";import"./useSetFieldFocused-CIw19ChY.js";import"./useBaseUiId-B3pu0KQR.js";import"./getPseudoElementBounds-DBEeSaxt.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BQEGzuuh.js";import"./useOpenInteractionType-YOybJBlw.js";import"./useTypeahead-wntcgPEn.js";import"./inertValue-ik1_vw6T.js";import"./CompositeList-Brk_7cdS.js";import"./useCompositeListItem-DeBelgjw.js";import"./usePositioner-C6qyOxON.js";import"./DirectionContext-wrkiSe6i.js";import"./useAnchoredPopupScrollLock-BXboOwWU.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BBV73ltW.js";import"./composite-DrRmP47D.js";import"./CSPContext-DGwImJTt.js";import"./sparkles-tWYI8VD9.js";import"./text-B1oF154B.js";import"./useRender-BscGWCka.js";import"./paperclip-DmgmDJYl.js";import"./plus-DvjlXPFZ.js";import"./book-open-BsFJ7-gv.js";import"./book-D8inugZD.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-Cq9DjaUg.js";import"./TooltipProvider-D7uTKanJ.js";import"./store-B0x9P7GC.js";import"./safePolygon-Dbssx7yi.js";import"./useFocus-Dd4wQRFb.js";import"./usePopupHandleStore-C7aqjlX8.js";import"./FloatingPortalLite-B85f3kC2.js";import"./textarea-D9m2ooN-.js";import"./menu-parts-vTZ1gy-2.js";import"./chevron-right-DUOJr3Nq.js";import"./circle-D05WD7di.js";import"./MenuSubmenuTrigger-u7pvl5Lw.js";import"./useTriggerSwitchTransition-CzTWpQhU.js";import"./getHighlightReason-DYDzJLdg.js";import"./Separator-BGzTkCyy.js";import"./input-2Ix9hJnS.js";import"./Input-Dl46ZESX.js";import"./MenuList-DvWORft6.js";import"./CompositeItem-Da5TEp6k.js";import"./useCompositeItem-BuByll4J.js";import"./useTriggerFocusGuards-CmY_sQ5t.js";import"./filter-DQh0WbKn.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DHH7wZo8.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
