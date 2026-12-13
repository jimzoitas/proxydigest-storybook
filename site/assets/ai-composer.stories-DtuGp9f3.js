import{j as e,r as m}from"./iframe-BQpxr49o.js";import{A as v,a as B,b as C}from"./ai-composer-DXiWbvl9.js";import{P as R,a as E,b as k}from"./prompt-input-BXzJAlSP.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-3MxEzefN.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Tt5ICjXF.js";import"./indicator-Dy8PNUXb.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-smn9SN6-.js";import"./useButton-BrlNOgvD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DbnHXNhx.js";import"./useRenderElement-CR1FRuun.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C0br9lgo.js";import"./createLucideIcon-D7Q7P5ft.js";import"./square-CQ3cYCKj.js";import"./arrow-up-FmY_5OC3.js";import"./select-Dv5u6vlL.js";/* empty css                    */import"./chevron-down-HaoehwcV.js";import"./floating-BNEmHnI0.js";import"./check-C8kuf57x.js";import"./icon-BXqv9LPW.js";import"./SelectSeparator-4UrDqVp4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-Hwp8cpvo.js";import"./reason-parts-Cuv2eeAY.js";import"./FloatingRootStore-7GC8ioL4.js";import"./useOpenChangeComplete-BbNaFqvI.js";import"./index-GPjCnkd9.js";import"./index-BUIe47ws.js";import"./useAnimationFrame-Bwn8G4cP.js";import"./useOnMount-BEHiY3pJ.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-pqVe6fJ4.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DwXbNdlV.js";import"./with-selector-ZcYRoM16.js";import"./useTimeout-DOKH_fmL.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DMV_xxWb.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Co9AQ_W0.js";import"./useValueAsRef-BZac4THa.js";import"./useSetFieldFocused-RfECY3Pq.js";import"./useBaseUiId-DtZt8nCm.js";import"./getPseudoElementBounds-DPYRb2jg.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BkoXI2aI.js";import"./useOpenInteractionType-DCTEEIi8.js";import"./useTypeahead-BJ-71TAo.js";import"./inertValue-Dtp3_eQD.js";import"./CompositeList-DB3xtgkU.js";import"./useCompositeListItem-B2Ac4bbM.js";import"./usePositioner-CTD_pN-c.js";import"./DirectionContext-C53xaM4t.js";import"./useAnchoredPopupScrollLock-DlkwL_EQ.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Mr0kmOPe.js";import"./composite-DrRmP47D.js";import"./CSPContext-CohdpYm_.js";import"./sparkles-BSUSXnaj.js";import"./text-CGbNjyDb.js";import"./useRender-DaK0umcY.js";import"./paperclip-CpBFfdp8.js";import"./plus-8zEpS6Tv.js";import"./book-open-BOHE-ib0.js";import"./book-t8FeU7e6.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-Bas1o7LP.js";import"./TooltipProvider-dNzwWWEL.js";import"./store-D7jAM58Q.js";import"./safePolygon-BJbU7VUA.js";import"./useFocus-B1-PGAh5.js";import"./usePopupHandleStore-B6npFnHp.js";import"./FloatingPortalLite-HSRcWfo0.js";import"./textarea-DyggML07.js";import"./menu-parts-C4s7eGKZ.js";import"./chevron-right-CHCONLS_.js";import"./circle-DjI1CwIG.js";import"./MenuSubmenuTrigger-fz-bNB_2.js";import"./useTriggerSwitchTransition-C64HU9qf.js";import"./getHighlightReason-CF80s24c.js";import"./Separator-DVRBc68Z.js";import"./input-WQERsveI.js";import"./Input-DVPP17ON.js";import"./MenuList-DdqD9SW3.js";import"./CompositeItem-B0vQ3Fq9.js";import"./useCompositeItem-CoJlqlPT.js";import"./useTriggerFocusGuards-D8SVheUS.js";import"./filter-CocvbmUb.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-bNnXfFCN.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
