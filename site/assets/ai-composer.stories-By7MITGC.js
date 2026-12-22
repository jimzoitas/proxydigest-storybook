import{j as e,r as m}from"./iframe-immX5XYj.js";import{A as v,a as B,b as C}from"./ai-composer-CZqXZ7LE.js";import{P as R,a as E,b as k}from"./prompt-input-DqB9Ynx1.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-koV3uLub.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DxAed1mB.js";import"./indicator-Bqe8Iz6K.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-i7VfapRq.js";import"./useButton-DDSMiFMt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-4fEr3e79.js";import"./useRenderElement-BafIqLDt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BTdcChIM.js";import"./createLucideIcon-5PtV2NKY.js";import"./square-BAatmd8k.js";import"./arrow-up-BqNqofmz.js";import"./select-LFY6Bz8q.js";/* empty css                    */import"./chevron-down-DA_cotCf.js";import"./floating-BNEmHnI0.js";import"./check-DNVGChEx.js";import"./icon-Z5trjuia.js";import"./SelectSeparator-fQPTZ8tV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-IQ6Z7WfL.js";import"./reason-parts-CN0CS1f1.js";import"./FloatingRootStore-D6x1x6sP.js";import"./useOpenChangeComplete-C6_S2Bjh.js";import"./index-DBpJbEB6.js";import"./index-uJUyyLxt.js";import"./useAnimationFrame-DgRoMwr8.js";import"./useOnMount-YfYh1iFm.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-C1XmELXZ.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BKr-hdue.js";import"./with-selector-Bx7zGFyi.js";import"./useTimeout-B5GtIAOU.js";import"./useTransitionStatus-CEaqHwq2.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BGWxVOHE.js";import"./useValueAsRef-jzFnt_3N.js";import"./useSetFieldFocused-CYYwcy3e.js";import"./useBaseUiId-BoyN5mhH.js";import"./getPseudoElementBounds-DOPelKcd.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CetZh08j.js";import"./useOpenInteractionType-DZ2-pLfx.js";import"./useTypeahead-DISEq9vN.js";import"./inertValue-BNywhKE7.js";import"./CompositeList-lYZXTkRG.js";import"./useCompositeListItem-BPDp4TWg.js";import"./usePositioner-Cegw36ch.js";import"./DirectionContext-BpDjMbUI.js";import"./useAnchoredPopupScrollLock-BDJEmZd7.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CzG6owFX.js";import"./composite-DrRmP47D.js";import"./CSPContext--1t-az33.js";import"./sparkles-CR0mWd0n.js";import"./text-Bb6-2_cM.js";import"./tooltip-DlrIEUWb.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-D8eZDz7k.js";import"./store-CZ0FXbv3.js";import"./safePolygon-x0BLhn--.js";import"./useFocus-CBOBflQQ.js";import"./usePopupHandleStore-B9ImbIMc.js";import"./FloatingPortalLite-CLHKJptn.js";import"./useRender-Dbr74T2c.js";import"./paperclip-n6x2iJ--.js";import"./plus-CFhYUiow.js";import"./book-open-BFCTD5Tz.js";import"./book-Bcg_fVZ9.js";import"./textarea-DEXKLpur.js";import"./menu-parts-BM7o3nhY.js";import"./chevron-right-wqMhJHEx.js";import"./circle-CMIrv7x1.js";import"./MenuSubmenuTrigger-D8Nq7sHw.js";import"./useTriggerSwitchTransition-BKdJQvaL.js";import"./getHighlightReason-LpumLkbJ.js";import"./Separator-DOMacyOB.js";import"./input-CVr0h4zW.js";import"./Input-BG2nhXpg.js";import"./MenuList-C_h0Y1hi.js";import"./CompositeItem-O2YYJjOK.js";import"./useCompositeItem-1LKiTsaF.js";import"./useTriggerFocusGuards-gfPoOmpB.js";import"./filter-BU2rSvFK.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-D-m-FrPX.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
