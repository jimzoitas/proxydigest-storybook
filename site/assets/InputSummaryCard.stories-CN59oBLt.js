import{j as e,r as y}from"./iframe-0dJlRYZZ.js";import{D as h,a as x,b as v,c as f}from"./dropdown-menu-QCEOMlE0.js";import{I as g}from"./InputSummaryCard-B3zSR6GR.js";import{B as w}from"./button-BUNy-xLS.js";import{c as b}from"./createLucideIcon-CVjIjz0e.js";import{P as B}from"./paperclip-ynajOUOE.js";import{E}from"./ellipsis-B86QFZ8b.js";import{T as k}from"./text-DOxVBgFq.js";import"./preload-helper-PPVm8Dsz.js";import"./menu-zCWzqPzW.js";import"./numeric-defaults-Cin2B-GS.js";/* empty css                            */import"./slot-B3SIkUMr.js";import"./useRender-CR5RJLhi.js";import"./useRenderElement-CtfoaApe.js";import"./as-child-button-DT9ZGg5U.js";import"./overlay-events-CRfTX8N5.js";import"./DirectionProvider-CUee1vxc.js";import"./DirectionContext-BLqdx_EC.js";import"./MenuList-lYht_upg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useTimeout-9B4iuANR.js";import"./useOnMount-C0VX5Oeu.js";import"./owner-CvMgaIeV.js";import"./ReactStore-CQrjhIGv.js";import"./index-DS8CI1yP.js";import"./index-D8-ZDdEu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Crp4-T2R.js";import"./useIsoLayoutEffect-BUmkl9W7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./index-BW83Wz31.js";import"./with-selector--FgN9Yh9.js";import"./FloatingRootStore-Cgbg79qz.js";import"./useOpenChangeComplete-CorKjXWM.js";import"./useAnimationFrame-CmnxM63w.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CnMSzv5o.js";import"./MenuSubmenuTrigger-r1M5_9eZ.js";import"./useControlled-DYIX7e2R.js";import"./useCompositeListItem-DE2ZZf3i.js";import"./useBaseUiId-w07AeG6P.js";import"./ToolbarRootContext-BcOlzUwA.js";import"./composite-DrRmP47D.js";import"./usePositioner-DVoHLx5w.js";import"./useValueAsRef-BSZ2Tzyv.js";import"./safePolygon-DhbdgVEQ.js";import"./useOpenInteractionType-BF_2Daej.js";import"./useValueChanged-CcyQFOIq.js";import"./inertValue-CcvJbnC8.js";import"./CompositeList-B9lrq-Xe.js";import"./useTriggerSwitchTransition-BWQXb8SB.js";import"./useAnchoredPopupScrollLock-DnkG7W_m.js";import"./getHighlightReason-DP37FSQ-.js";import"./store-DEZ7v_so.js";import"./useTypeahead-7VK10n3U.js";import"./useButton-BrDcSRri.js";import"./getPseudoElementBounds-DEdVWD3L.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-txel0U66.js";import"./useCompositeItem-Bs2zReLs.js";import"./useTriggerFocusGuards-DKe4CezV.js";import"./useFocus-D15sRn4d.js";import"./usePopupHandleStore-gn5uD9Tq.js";import"./filter-BpQgaDiB.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-CXAgEiHf.js";import"./input-BYhZsbmS.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./field-presentation-qE0Gn61q.js";/* empty css                    */import"./use-group-length-YL8oUfPm.js";import"./chevron-right-gUm2DAdf.js";import"./circle-ChveJsXK.js";import"./check-CpS6JdUW.js";import"./StatusIndicator-Bvl7xOl9.js";import"./telescope-DS8CRGCq.js";import"./file-text-r0bMCTf5.js";import"./lightbulb-CV6PzEd-.js";import"./icon-hV-CKqC9.js";import"./cn-M6QGW1UD.js";import"./card-BT2iqsTx.js";import"./indicator-CI9rDRj6.js";import"./Button-BTwk_0Wm.js";import"./loader-circle-CHPRFdzp.js";const A=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]],R=b("archive",A),{expect:r,userEvent:o,within:s}=__STORYBOOK_MODULE_TEST__,T={idea:"Idea",brief:"Brief",opportunity:"Opportunity"};function j({showAttachments:n,showActions:a,...t}){const[i,p]=y.useState("");return e.jsxs(e.Fragment,{children:[e.jsx(g,{...t,kindLabel:t.kindLabel||T[t.kind],menu:t.appearance!=="compact"&&e.jsxs(h,{children:[e.jsx(x,{asChild:!0,children:e.jsx(w,{iconOnly:!0,size:"xsmall",emphasis:"ghost","aria-label":`Actions for ${t.title}`,children:e.jsx(E,{})})}),e.jsx(v,{align:"end",children:e.jsx(f,{onSelect:()=>p("Edit requested"),children:"Edit input"})})]}),attachments:n&&e.jsxs(w,{size:"xsmall",emphasis:"ghost",onClick:()=>p("Files requested"),children:[e.jsx(B,{}),"2 files"]}),actions:a&&e.jsx(w,{iconOnly:!0,size:"xsmall",emphasis:"ghost","aria-label":"Park input",onClick:()=>p("Park requested"),children:e.jsx(R,{})})}),i&&e.jsx(k,{variant:"caption",role:"status",children:i})]})}const me={title:"Components/Surfaces/Input Summary Card",component:g,render:n=>e.jsx(j,{...n}),tags:["autodocs"],args:{title:"Hidden-veggie fruit pouch",description:"Sweet fruit base carrying a full veg serving: spinach + sweet potato behind berry.",kind:"idea",kindLabel:"",appearance:"compact",showAttachments:!1,showActions:!1},argTypes:{kind:{control:"inline-radio",options:["idea","brief","opportunity"]},appearance:{control:"inline-radio",options:["compact","plain","outlined"]}},parameters:{docs:{description:{component:"Use compact cards in Project Knowledge and Concepts. The title reveals details and actions. Attached files can be reached directly. Plain and outlined cards support always-visible details."}}}},c={},m={args:{showAttachments:!0,showActions:!0,kind:"brief"},play:async({canvasElement:n,args:a})=>{const t=s(n),i=t.getByRole("button",{name:a.title});if(!a.description)throw new Error("Missing example description");await r(i).toHaveAttribute("aria-expanded","false"),await r(t.queryByText(a.description)).toBeNull(),await r(t.queryByRole("button",{name:/Actions for/})).toBeNull(),await o.click(t.getByRole("button",{name:"2 files"})),await r(i).toHaveAttribute("aria-expanded","false"),i.focus(),await o.keyboard("{Enter}"),await r(i).toHaveAttribute("aria-expanded","true"),await r(t.getByText(a.description)).toBeVisible(),await r(t.getByRole("status")).toHaveTextContent("Files requested"),await o.click(t.getByRole("button",{name:"Park input"})),await r(t.getByRole("status")).toHaveTextContent("Park requested"),await o.click(i),await r(t.queryByText(a.description)).toBeNull()}},l={args:{defaultExpanded:!0,showAttachments:!0,showActions:!0,kind:"opportunity"}},u={args:{appearance:"outlined",showAttachments:!0,showActions:!0}},d={args:{appearance:"plain",showActions:!0},play:async({canvasElement:n,args:a})=>{const t=s(n),i=t.getByRole("article",{name:a.title});await r(s(i).getByRole("heading",{name:a.title})).toBeVisible(),s(i).getByRole("button",{name:`Actions for ${a.title}`}).focus(),await o.keyboard("{Enter}"),await o.click(await s(n.ownerDocument.body).findByRole("menuitem",{name:"Edit input"})),await r(t.getByRole("status")).toHaveTextContent("Edit requested")}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    showAttachments: true,
    showActions: true,
    kind: "brief"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", {
      name: args.title
    });
    if (!args.description) throw new Error("Missing example description");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.queryByText(args.description)).toBeNull();
    await expect(canvas.queryByRole("button", {
      name: /Actions for/
    })).toBeNull();
    await userEvent.click(canvas.getByRole("button", {
      name: "2 files"
    }));
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText(args.description)).toBeVisible();
    await expect(canvas.getByRole("status")).toHaveTextContent("Files requested");
    await userEvent.click(canvas.getByRole("button", {
      name: "Park input"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Park requested");
    await userEvent.click(trigger);
    await expect(canvas.queryByText(args.description)).toBeNull();
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    defaultExpanded: true,
    showAttachments: true,
    showActions: true,
    kind: "opportunity"
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "outlined",
    showAttachments: true,
    showActions: true
  }
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "plain",
    showActions: true
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole("article", {
      name: args.title
    });
    await expect(within(card).getByRole("heading", {
      name: args.title
    })).toBeVisible();
    const menu = within(card).getByRole("button", {
      name: \`Actions for \${args.title}\`
    });
    menu.focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByRole("menuitem", {
      name: "Edit input"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Edit requested");
  }
}`,...d.parameters?.docs?.source}}};const le=["Playground","CompactWithFiles","Expanded","Anatomy","MenuActions"];export{u as Anatomy,m as CompactWithFiles,l as Expanded,d as MenuActions,c as Playground,le as __namedExportsOrder,me as default};
