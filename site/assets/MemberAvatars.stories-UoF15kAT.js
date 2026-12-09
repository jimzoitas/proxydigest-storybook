import{j as s}from"./iframe-DDT88iIZ.js";/* empty css                      */import{M as v}from"./MemberAvatars-DsFs-2WP.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-CmUSL4q5.js";import"./tooltip-UphIJVGX.js";/* empty css                 */import"./overlay-anchored-Un2xEz8L.js";import"./slot-D-6aZ4Gq.js";import"./useRender-DcwzUVpo.js";import"./useRenderElement-BZiJ8cBy.js";import"./TooltipProvider-B0fCc_sk.js";import"./ReactStore-BdYFZJ6w.js";import"./index-CFm10fmk.js";import"./index-DdJjd34m.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C_VyUy3l.js";import"./useIsoLayoutEffect-BU4kciyt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BKCQigt7.js";import"./with-selector-D2y06o5l.js";import"./FloatingRootStore-DU60aK0p.js";import"./useOpenChangeComplete-CbykOToQ.js";import"./useAnimationFrame-BSQ1FKdA.js";import"./useOnMount-C_tVLBcM.js";import"./useTimeout-BP45pN49.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BU6wEtgA.js";import"./store-rzJJ-zvm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BKVIEiJz.js";import"./useBaseUiId-Dc3HFIRV.js";import"./safePolygon-8yYSJDdc.js";import"./useFocus-BfV9h6GZ.js";import"./usePopupHandleStore-CxgbYVcW.js";import"./FloatingPortalLite-B9m4p6tN.js";import"./usePositioner-BnYpP8vq.js";import"./DirectionContext-B45wjjnR.js";import"./as-child-button-Bd6kmnlM.js";import"./overlay-events-D--LJ9Zh.js";/* empty css                            */import"./PopoverPopup-B4qCbkgW.js";import"./useButton-BTHJ9Uqz.js";import"./useTriggerFocusGuards-C5CJv6lC.js";import"./useOpenInteractionType-CWhb5Her.js";import"./useValueChanged-C4LJ5bvt.js";import"./inertValue-C1MPw_ao.js";import"./useTriggerSwitchTransition-F2ao2Qcc.js";import"./useAnchoredPopupScrollLock-B5Af92DO.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DVxIzyOh.js";import"./PreviewCardPopup-DPkf5pho.js";import"./use-group-length-B7TmCtNa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./roleDisplayNames-DKFIMRlz.js";import"./user-plus-B7ueIIHw.js";import"./createLucideIcon-B_Xo-fA6.js";import"./user-star-DqNd18in.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-pLC5H-Io.js";import"./avatar-Cge7bckn.js";import"./cn-M6QGW1UD.js";import"./AvatarFallback-LP0RoxlL.js";const{expect:t,userEvent:y,within:r}=__STORYBOOK_MODULE_TEST__,x=[{id:"one-owner",userId:"one",userDisplayName:"Maya Chen",role:"creator"},{id:"one-editor",userId:"one",userDisplayName:"Maya Chen",role:"editor"},{id:"two",userDisplayName:"Alex Rivera",role:"editor"},{id:"three",userDisplayName:"Sam",role:"viewer"},{id:"four",role:"viewer"},{id:"five",userDisplayName:"Noor Ali",role:"viewer"}],He={title:"Components/Data Display/Member Avatars",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Overlapping member initials with role color and hover tooltips. Duplicate records with the same userId (or id) are combined; maxDisplay counts unique members and the overflow avatar reports the remaining count. Sizes, border and grayscale are independent options. Roles can be supplied as role strings, role arrays or roles arrays; duplicate records aggregate the normalized values before choosing the strongest role color."}}},args:{members:x,maxDisplay:3,size:"sm",showBorder:!0,grayscale:!1},argTypes:{members:{control:"object"},maxDisplay:{control:{type:"number",min:0,max:6}},size:{control:"select",options:["sm","md"]},showBorder:{control:"boolean"},grayscale:{control:"boolean"},roles:{control:"object"}}},i={},n={render:a=>s.jsx("div",{className:"pf-story-spacious-stack",children:["sm","md"].map(e=>s.jsxs("div",{className:"pf-story-compact-stack",children:[s.jsx("p",{className:"pf-story-body",children:e}),s.jsx(v,{...a,size:e})]},e))}),play:async({canvasElement:a})=>{const e=r(a).getAllByRole("group",{name:"Members"}),o=e.map(g=>r(g).getByText("MC").parentElement?.getAttribute("data-size")),w=e.map(g=>r(g).getByRole("img",{name:"2 more members"}).getAttribute("data-size"));await t(o).toEqual(["small","medium"]),await t(w).toEqual(["small","medium"])}},m={args:{grayscale:!0,showBorder:!1}},p={args:{maxDisplay:6}},l={args:{members:[]}},c={args:{members:[{id:"custom",userDisplayName:"Rae Park",role:"team-editor"}],roles:[{name:"Editor",value:"team-editor"}]}},d={play:async({canvasElement:a})=>{const e=r(a);await t(e.getAllByText("MC")).toHaveLength(1),await t(e.getByText("+2")).toBeVisible(),await y.hover(e.getByText("MC")),await t(await r(document.body).findByRole("tooltip")).toHaveTextContent("Maya Chen"),await y.unhover(e.getByText("MC"))}},u={args:{members:[{id:"maya-a",userId:"maya",userDisplayName:"Maya Chen",roles:["viewer","editor"]},{id:"maya-b",userId:"maya",userDisplayName:"Maya Chen",role:["admin","editor"]},{id:"alex",userDisplayName:"Alex Rivera",role:"viewer; editor"}]},play:async({canvasElement:a})=>{const e=r(a);await t(e.getAllByText("MC")).toHaveLength(1),await t(e.getByText("MC")).toHaveAttribute("data-tone","admin"),await t(e.getByText("AR")).toHaveAttribute("data-tone","editor"),await y.hover(e.getByText("MC"));const o=await r(document.body).findByRole("tooltip");await t(o).toHaveTextContent(/Maya Chen/),await t(o).toHaveTextContent(/Viewer/),await t(o).toHaveTextContent(/Editor/),await y.unhover(e.getByText("MC"))}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-spacious-stack">
      {(["sm", "md"] as const).map(size => <div key={size} className="pf-story-compact-stack">
          <p className="pf-story-body">{size}</p>
          <MemberAvatars {...args} size={size} />
        </div>)}
    </div>,
  play: async ({
    canvasElement
  }) => {
    const groups = within(canvasElement).getAllByRole("group", {
      name: "Members"
    });
    const initialsSizes = groups.map(group => within(group).getByText("MC").parentElement?.getAttribute("data-size"));
    const overflowSizes = groups.map(group => within(group).getByRole("img", {
      name: "2 more members"
    }).getAttribute("data-size"));
    await expect(initialsSizes).toEqual(["small", "medium"]);
    await expect(overflowSizes).toEqual(["small", "medium"]);
  }
}`,...n.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    grayscale: true,
    showBorder: false
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    maxDisplay: 6
  }
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    members: []
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
    await expect(canvas.getByText("MC")).toHaveAttribute("data-tone", "admin");
    await expect(canvas.getByText("AR")).toHaveAttribute("data-tone", "editor");
    await userEvent.hover(canvas.getByText("MC"));
    const tooltip = await within(document.body).findByRole("tooltip");
    await expect(tooltip).toHaveTextContent(/Maya Chen/);
    await expect(tooltip).toHaveTextContent(/Viewer/);
    await expect(tooltip).toHaveTextContent(/Editor/);
    await userEvent.unhover(canvas.getByText("MC"));
  }
}`,...u.parameters?.docs?.source}}};const ke=["Playground","Sizes","GrayscaleWithoutBorder","AllMembersAndFallback","Empty","RoleDefinitions","DeduplicationAndTooltip","ArrayRolesAndDuplicateRecords"];export{p as AllMembersAndFallback,u as ArrayRolesAndDuplicateRecords,d as DeduplicationAndTooltip,l as Empty,m as GrayscaleWithoutBorder,i as Playground,c as RoleDefinitions,n as Sizes,ke as __namedExportsOrder,He as default};
