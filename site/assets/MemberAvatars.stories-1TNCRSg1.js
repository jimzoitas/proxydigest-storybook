import{j as r}from"./iframe-CQoO2a-g.js";/* empty css                      */import{M as v}from"./MemberAvatars-DpOEVtr5.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-DiayYBSE.js";import"./avatar-HiD_7yug.js";import"./slot-Bkpn3x2D.js";import"./useRender-CxpDQHYI.js";import"./useRenderElement-CsoAtTM_.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./AvatarFallback-4WZ6y2Qo.js";import"./useTimeout-ie30KUPW.js";import"./useOnMount-DQd8bO6r.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useIsoLayoutEffect-BWcCxQ9H.js";import"./useOpenChangeComplete-5x4t5_eK.js";import"./index-BFN_uSen.js";import"./index-BCh4S4-4.js";import"./useAnimationFrame-CCTOiuwZ.js";import"./useTransitionStatus-DJSB_R6Z.js";import"./tooltip-CCEvrbt5.js";/* empty css                 */import"./overlay-anchored-y-tmuEQv.js";import"./TooltipProvider-CZrPNQDe.js";import"./ReactStore-B-0vsCiw.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DHxvwJBG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BDghPeGi.js";import"./with-selector-dcoJQr9B.js";import"./FloatingRootStore-CTo87VKQ.js";import"./element-BwB3TpQJ.js";import"./store-BdXfig9w.js";import"./useValueAsRef-CBER0slt.js";import"./useBaseUiId-C5njh3gc.js";import"./safePolygon-BSnABsF5.js";import"./useFocus-CpRMOhNn.js";import"./usePopupHandleStore-DQThhq9O.js";import"./FloatingPortalLite-oYTusYSw.js";import"./usePositioner-Bb9yk3zz.js";import"./DirectionContext-DADp9tUa.js";import"./as-child-button-Ly7DiDZR.js";import"./overlay-events-CVxI4tjV.js";/* empty css                            */import"./PopoverPopup-xmiqPI0W.js";import"./useButton-CZw1uYus.js";import"./useTriggerFocusGuards-BNOzFU0K.js";import"./useOpenInteractionType-D9y5zYIx.js";import"./useValueChanged-B_REIAcB.js";import"./inertValue-BLVThwlz.js";import"./useTriggerSwitchTransition-BAJxMmEU.js";import"./useAnchoredPopupScrollLock-Bkor0Fgh.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Bqf1cUkG.js";import"./PreviewCardPopup-NiRP4cJ8.js";import"./use-group-length-CLX2P33z.js";import"./roleDisplayNames-CvsXXHG_.js";import"./user-plus-h3y6c7Fw.js";import"./createLucideIcon-CgBoUIgm.js";import"./user-star-FvBDdQcI.js";import"./roleColors-Bo-0yU7V.js";import"./useTranslation-B3VEYkDv.js";const{expect:a,userEvent:d,within:y}=__STORYBOOK_MODULE_TEST__,g=[{id:"one-owner",userId:"one",userDisplayName:"Maya Chen",role:"creator"},{id:"one-editor",userId:"one",userDisplayName:"Maya Chen",role:"editor"},{id:"two",userDisplayName:"Alex Rivera",role:"editor"},{id:"three",userDisplayName:"Sam",role:"viewer"},{id:"four",role:"viewer"},{id:"five",userDisplayName:"Noor Ali",role:"viewer"}],Ee={title:"Components/Data Display/Member Avatars",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Overlapping member initials with role color and hover tooltips. Duplicate records with the same userId (or id) are combined; maxDisplay counts unique members and the overflow avatar reports the remaining count. Sizes, border and grayscale are independent options. Roles can be supplied as role strings, role arrays or roles arrays; duplicate records aggregate the normalized values before choosing the strongest role color."}}},args:{members:g,maxDisplay:3,size:"sm",showBorder:!0,grayscale:!1},argTypes:{members:{control:"object"},maxDisplay:{control:{type:"number",min:0,max:6}},size:{control:"select",options:["sm","md","lg"]},showBorder:{control:"boolean"},grayscale:{control:"boolean"},roles:{control:"object"}}},o={},s={render:t=>r.jsx("div",{className:"pf-story-spacious-stack",children:["sm","md","lg"].map(e=>r.jsxs("div",{className:"pf-story-compact-stack",children:[r.jsx("p",{className:"pf-story-body",children:e}),r.jsx(v,{...t,size:e})]},e))})},i={args:{grayscale:!0,showBorder:!1}},n={args:{maxDisplay:6}},m={args:{members:[]}},p={args:{members:[{id:"custom",userDisplayName:"Rae Park",role:"team-editor"}],roles:[{name:"Editor",value:"team-editor"}]}},c={play:async({canvasElement:t})=>{const e=y(t);await a(e.getAllByText("MC")).toHaveLength(1),await a(e.getByText("+2")).toBeVisible(),await d.hover(e.getByText("MC")),await a(await y(document.body).findByRole("tooltip")).toHaveTextContent("Maya Chen"),await d.unhover(e.getByText("MC"))}},l={args:{members:[{id:"maya-a",userId:"maya",userDisplayName:"Maya Chen",roles:["viewer","editor"]},{id:"maya-b",userId:"maya",userDisplayName:"Maya Chen",role:["admin","editor"]},{id:"alex",userDisplayName:"Alex Rivera",role:"viewer; editor"}]},play:async({canvasElement:t})=>{const e=y(t);await a(e.getAllByText("MC")).toHaveLength(1),await a(e.getByText("MC")).toHaveClass("pf-role__avatar-admin"),await a(e.getByText("AR")).toHaveClass("pf-role__avatar-edit"),await d.hover(e.getByText("MC"));const u=await y(document.body).findByRole("tooltip");await a(u).toHaveTextContent(/Maya Chen/),await a(u).toHaveTextContent(/Viewer/),await a(u).toHaveTextContent(/Editor/),await d.unhover(e.getByText("MC"))}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-spacious-stack">
      {(["sm", "md", "lg"] as const).map(size => <div key={size} className="pf-story-compact-stack">
          <p className="pf-story-body">{size}</p>
          <MemberAvatars {...args} size={size} />
        </div>)}
    </div>
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    grayscale: true,
    showBorder: false
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    maxDisplay: 6
  }
}`,...n.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    members: []
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    members: [{
      id: "custom",
      userDisplayName: "Rae Park",
      role: "team-editor"
    }],
    roles: [{
      name: "Editor",
      value: "team-editor"
    }]
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByText("MC")).toHaveLength(1);
    await expect(canvas.getByText("+2")).toBeVisible();
    await userEvent.hover(canvas.getByText("MC"));
    await expect(await within(document.body).findByRole("tooltip")).toHaveTextContent("Maya Chen");
    await userEvent.unhover(canvas.getByText("MC"));
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    members: [{
      id: "maya-a",
      userId: "maya",
      userDisplayName: "Maya Chen",
      roles: ["viewer", "editor"]
    }, {
      id: "maya-b",
      userId: "maya",
      userDisplayName: "Maya Chen",
      role: ["admin", "editor"]
    }, {
      id: "alex",
      userDisplayName: "Alex Rivera",
      role: "viewer; editor"
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByText("MC")).toHaveLength(1);
    await expect(canvas.getByText("MC")).toHaveClass("pf-role__avatar-admin");
    await expect(canvas.getByText("AR")).toHaveClass("pf-role__avatar-edit");
    await userEvent.hover(canvas.getByText("MC"));
    const tooltip = await within(document.body).findByRole("tooltip");
    await expect(tooltip).toHaveTextContent(/Maya Chen/);
    await expect(tooltip).toHaveTextContent(/Viewer/);
    await expect(tooltip).toHaveTextContent(/Editor/);
    await userEvent.unhover(canvas.getByText("MC"));
  }
}`,...l.parameters?.docs?.source}}};const He=["Playground","Sizes","GrayscaleWithoutBorder","AllMembersAndFallback","Empty","RoleDefinitions","DeduplicationAndTooltip","ArrayRolesAndDuplicateRecords"];export{n as AllMembersAndFallback,l as ArrayRolesAndDuplicateRecords,c as DeduplicationAndTooltip,m as Empty,i as GrayscaleWithoutBorder,o as Playground,p as RoleDefinitions,s as Sizes,He as __namedExportsOrder,Ee as default};
